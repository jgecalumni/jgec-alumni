import {
    BaseQueryFn,
    FetchArgs,
    FetchBaseQueryError,
    createApi,
    fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";

const rawBaseQuery = fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "/v1/api",
    credentials: "include",
});

async function encryptLoginCredentials(
    publicKeyPem: string,
    credentials: { email: string; password: string }
): Promise<string> {
    if (typeof window === "undefined" || !window.crypto?.subtle) {
        throw new Error("Secure context (HTTPS or localhost) is required to encrypt login credentials.");
    }
    const pemBody = publicKeyPem
        .replace(/-----BEGIN PUBLIC KEY-----/g, "")
        .replace(/-----END PUBLIC KEY-----/g, "")
        .replace(/\s+/g, "");
    const binary = atob(pemBody);
    const der = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const key = await window.crypto.subtle.importKey(
        "spki",
        der.buffer,
        { name: "RSA-OAEP", hash: "SHA-256" },
        false,
        ["encrypt"]
    );
    const encoded = new TextEncoder().encode(JSON.stringify(credentials));
    const encrypted = await window.crypto.subtle.encrypt({ name: "RSA-OAEP" }, key, encoded);
    const bytes = new Uint8Array(encrypted);
    let out = "";
    for (let i = 0; i < bytes.length; i++) out += String.fromCharCode(bytes[i]);
    return btoa(out);
}

const baseQueryWithReauth: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions) => {
    let result = await rawBaseQuery(args, api, extraOptions);
    if (result.error && result.error.status === 401) {
        const url = typeof args === "string" ? args : args.url;

        if (!url.includes("/auth/member/refresh") && !url.includes("/auth/member/admin/login")) {
            const refreshResult = await rawBaseQuery(
                {
                    url: "/auth/member/refresh",
                    method: "POST",
                },
                api,
                extraOptions
            );

            if (refreshResult.data) {
                result = await rawBaseQuery(args, api, extraOptions);
            } else {
                if (typeof window !== "undefined" && window.location.pathname !== "/login") {
                    window.location.href = "/login";
                }
            }
        }
    }

    return result;
};

export const baseApi = createApi({
    reducerPath: "api",
    baseQuery: baseQueryWithReauth,
    tagTypes: ["login", "logout", "Users"],
    endpoints: (builder) => ({
        login: builder.mutation<any, { email: string; password: string }>({
            async queryFn(credentials, _api, _extraOptions, fetchWithBQ) {
                const keyRes = await fetchWithBQ({ url: "/auth/member/public-key", method: "GET" });
                if (keyRes.error) return { error: keyRes.error };
                const publicKey = (keyRes.data as any)?.publicKey;
                if (!publicKey) {
                    return { error: { status: "CUSTOM_ERROR", error: "Missing RSA public key", data: { message: "Missing RSA public key" } } };
                }
                try {
                    const payload = await encryptLoginCredentials(publicKey, credentials);
                    return fetchWithBQ({
                        url: "/auth/member/admin/login",
                        method: "POST",
                        body: { payload },
                        credentials: "include",
                    });
                } catch (err: any) {
                    return { error: { status: "CUSTOM_ERROR", error: err.message, data: { message: err.message } } };
                }
            },
            invalidatesTags: ["login"],
        }),
        logout: builder.mutation<any, void>({
            query: () => ({
                url: "/auth/member/admin/logout",
                method: "GET",
                credentials: "include",
            }),
            invalidatesTags: ["logout"],
        }),
        getAdminMe: builder.query<{ success: boolean; user: any }, void>({
            query: () => ({
                url: "/auth/member/admin/me",
                method: "GET",
                credentials: "include",
            }),
            providesTags: ["Users", "login"],
        }),
    }),
});

export const {
    useLoginMutation,
    useLogoutMutation,
    useGetAdminMeQuery,
} = baseApi;
