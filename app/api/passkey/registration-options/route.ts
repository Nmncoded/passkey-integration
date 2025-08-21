import { generateRegistrationOptions } from "@simplewebauthn/server";
import { NextRequest, NextResponse } from "next/server";
import { rpID, rpName } from "../../auth/[...nextauth]/auth";

export async function POST(request: NextRequest) {
  try {
    const { email, passkeys } = await request.json();

    const user = {
      id: Date.now().toString(),
      email,
      displayName: email.split("@")[0],
    };

    // Fix excludeCredentials logic
    let excludeCredentials: Array<{ id: string; type: "public-key" }> = [];
    if (passkeys && Array.isArray(passkeys)) {
      const userPasskeysEntry = passkeys.find(([userId]) => userId === user.id);
      if (userPasskeysEntry && userPasskeysEntry[1]) {
        excludeCredentials = userPasskeysEntry[1].map((pk: { id: string }) => ({
          id: pk.id,
          type: "public-key" as const,
        }));
      }
    }

    const options = await generateRegistrationOptions({
      rpName,
      rpID,
      userID: new TextEncoder().encode(user.id), // Fixed: include userID
      userName: user.email,
      userDisplayName: user.displayName,
      attestationType: "none",
      excludeCredentials,
      extensions: {
        credProps: true,
      },
      authenticatorSelection: {
        residentKey: "preferred",
        userVerification: "preferred",
      },
    });

    return NextResponse.json({ options, user });
  } catch (error) {
    console.error("Registration-options error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
