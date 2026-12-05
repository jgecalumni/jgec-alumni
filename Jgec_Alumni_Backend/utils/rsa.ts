import crypto from "crypto";


const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
	modulusLength: 2048,
	publicKeyEncoding: { type: "spki", format: "pem" },
	privateKeyEncoding: { type: "pkcs8", format: "pem" },
});

export function getRsaPublicKey(): string {
	return publicKey;
}

export function decryptCredentials(encryptedBase64: string): {
	email: string;
	password: string;
} {
	const decrypted = crypto.privateDecrypt(
		{
			key: privateKey,
			padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
			oaepHash: "sha256",
		},
		Buffer.from(encryptedBase64, "base64")
	);

	const parsed = JSON.parse(decrypted.toString("utf8"));
	if (typeof parsed?.email !== "string" || typeof parsed?.password !== "string") {
		throw new Error("Invalid decrypted credential payload");
	}
	return { email: parsed.email, password: parsed.password };
}
