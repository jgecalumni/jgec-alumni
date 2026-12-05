import assert from "assert";
import crypto from "crypto";
import { decryptCredentials, getRsaPublicKey } from "./rsa";

async function run() {
	const pem = getRsaPublicKey();
	assert.ok(pem.includes("BEGIN PUBLIC KEY"), "Expected SPKI PEM public key");

	// Mirror browser Web Crypto RSA-OAEP SHA-256 encryption
	const pemBody = pem
		.replace(/-----BEGIN PUBLIC KEY-----/g, "")
		.replace(/-----END PUBLIC KEY-----/g, "")
		.replace(/\s+/g, "");
	const der = Uint8Array.from(Buffer.from(pemBody, "base64"));
	const key = await crypto.webcrypto.subtle.importKey(
		"spki",
		der.buffer,
		{ name: "RSA-OAEP", hash: "SHA-256" },
		false,
		["encrypt"]
	);

	const sample = { email: "admin@jgecalumni.in", password: "P@ssw0rd!#123" };
	const encoded = new TextEncoder().encode(JSON.stringify(sample));
	const encrypted = await crypto.webcrypto.subtle.encrypt({ name: "RSA-OAEP" }, key, encoded);
	const payload = Buffer.from(encrypted).toString("base64");

	assert.notStrictEqual(payload.includes(sample.password), true);
	assert.deepStrictEqual(decryptCredentials(payload), sample);

	assert.throws(() => decryptCredentials("invalid-base64-ciphertext"));
	console.log("RSA round-trip self-check passed");
}

run().catch((err) => {
	console.error(err);
	process.exit(1);
});
