import { verifyAuthenticationResponse } from "@simplewebauthn/server";
import { NextRequest, NextResponse } from "next/server";
import { origin, rpID } from "../../auth/[...nextauth]/auth";

export async function POST(request: NextRequest) {
  try {
    const { response, user, credential } = await request.json();

    if (!user || !user.currentChallenge) {
      return NextResponse.json(
        { error: "Invalid authentication attempt" },
        { status: 400 }
      );
    }

    if (!credential) {
      return NextResponse.json(
        { error: "Credential not found" },
        { status: 404 }
      );
    }

    // Ensure publicKey is Uint8Array
    let publicKey = credential.publicKey;
    if (!(publicKey instanceof Uint8Array)) {
      if (Array.isArray(publicKey) || typeof publicKey === "object") {
        publicKey = new Uint8Array(Object.values(publicKey));
      } else {
        throw new Error("Invalid public key format");
      }
    }

    const verification = await verifyAuthenticationResponse({
      response,
      expectedChallenge: user.currentChallenge,
      expectedOrigin: origin,
      expectedRPID: rpID,
      credential: {
        id: credential.id,
        publicKey: publicKey,
        counter: credential.counter,
      },
      requireUserVerification: false,
    });

    if (verification.verified) {
      // Update counter would go here in a real implementation
      return NextResponse.json({
        verified: true,
        newCounter: verification.authenticationInfo.newCounter,
      });
    }

    return NextResponse.json({ verified: false });
  } catch (error) {
    console.error("Authentication-verify error:", error);
    return NextResponse.json(
      { error: "Authentication verification failed" },
      { status: 500 }
    );
  }
}
