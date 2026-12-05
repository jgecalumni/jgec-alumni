import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface IRegisterResponse {
	message: string;
	data: IRegisterType;
	success: boolean;
	error: boolean;
}



async function encryptLoginCredentials(
	publicKeyPem: string,
	credentials: ILoginType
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

export const baseApi = createApi({
	reducerPath: "api",
	baseQuery: fetchBaseQuery({
		baseUrl: process.env.NEXT_PUBLIC_API_URL || "/v1/api",
		credentials: "include",
	}),
	tagTypes: ["login", "logout", "register", "user"],
	endpoints: (builder) => ({
		login: builder.mutation<any, ILoginType>({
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
						url: "/auth/member/login",
						method: "POST",
						body: { payload },
					});
				} catch (err: any) {
					return { error: { status: "CUSTOM_ERROR", error: err.message, data: { message: err.message } } };
				}
			},
			invalidatesTags: ["login"],
		}),
		
		register: builder.mutation<IRegisterResponse, any>({
			query: (data) => ({
				url: "/auth/member/register",
				method: "POST",
				body: data,
			}),
			invalidatesTags: ["register"],
		}),
		logout: builder.mutation<any, void>({
			query: () => ({
				url: "/auth/member/logout",
				method: "GET",
			}),
			invalidatesTags: ["logout"],
		}),
	}),
});

export const {
	useLoginMutation,
	useRegisterMutation,
	useLogoutMutation,
} = baseApi;
