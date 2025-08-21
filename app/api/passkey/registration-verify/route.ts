import { verifyRegistrationResponse } from "@simplewebauthn/server";

import { NextRequest, NextResponse } from "next/server";
import { origin, rpID } from "../../auth/[...nextauth]/auth";

export async function POST(request: NextRequest) {
  try {
    const { response, user } = await request.json();
    // const user = users.get(email);

    console.log("registration-verify.ts 1", user, response);

    if (!user || !user.currentChallenge) {
      return NextResponse.json(
        { error: "invalid registration verify request" },
        { status: 400 }
      );
    }

    const verification = await verifyRegistrationResponse({
      response,
      expectedChallenge: user.currentChallenge,
      expectedOrigin: origin,
      expectedRPID: rpID,
    });
    console.log("registration-verify.ts 2", verification);

    if (verification.verified && verification.registrationInfo) {
      const { publicKey, id, counter } =
        verification.registrationInfo.credential;
      // Store the credential
      // const userPasskeys: any = passkeys.get(user.id) || [];
      const userPasskeys: Array<{
        id: string;
        publicKey: Uint8Array;
        counter: number;
        userId: string;
      }> = [];
      userPasskeys.push({
        id,
        publicKey,
        counter,
        userId: user.id,
      });
      // passkeys.set(user.id, userPasskeys);
      console.log("registration-verify.ts 1", user, response);
      // delete user.currentChallenge;
      return NextResponse.json({ verified: true, user, userPasskeys });
    }

    return NextResponse.json({ verified: false });
  } catch (error){
    console.error("Registration-verify error:", error);
    return NextResponse.json(
      { error: "Registration verification failed" },
      { status: 500 }
    );
  }
}
