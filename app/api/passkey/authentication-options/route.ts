import { generateAuthenticationOptions } from "@simplewebauthn/server";
import { NextRequest, NextResponse } from "next/server";
import { rpID } from "../../auth/[...nextauth]/auth";

export async function POST(request: NextRequest) {
	try {
		const { user, userPasskeys } = await request.json();
		// const user = users.get(email);

		if (!user) {
			return NextResponse.json({ error: "User not found" }, { status: 404 });
		}
		console.log("authentication-options.ts 1", user, userPasskeys);
		// const userPasskeys = passkeys.get(user.id) || [];

		const options = await generateAuthenticationOptions({
			rpID,
			allowCredentials: userPasskeys.map((pk: { id: string }) => ({
				id: pk.id,
				type: "public-key",
			})),
			userVerification: "preferred",
		});

		// Store challenge
		user.currentChallenge = options.challenge;
		console.log("authentication-options.ts 2", options);

		return NextResponse.json(options);
	} catch(error) {
		console.error("authentication-options error:", error);
		return NextResponse.json(
			{ error: "Failed to generate authentication options" },
			{ status: 500 }
		);
	}
}
