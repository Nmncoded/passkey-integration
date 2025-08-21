"use client";

import {
  startAuthentication,
  startRegistration,
} from "@simplewebauthn/browser";
import { useState } from "react";

interface PasskeyCredential {
  id: string;
  publicKey: string;
  counter: number;
  userId: string;
}

export default function PasskeyAuth() {
  // const { data: session, status } = useSession();
  // const [email, setEmail] = useState("");
  // const [passkeys, setPasskeys] = useState(
  //   new Map<string, PasskeyCredential[]>()
  // );
  // const [users, setUsers] = useState(new Map());
  // const [loading, setLoading] = useState(false);
  // const [error, setError] = useState("");
  // console.log(session, status);

  // const handleRegister = async () => {
  //   if (!email) {
  //     setError("Please enter an email address");
  //     return;
  //   }

  //   setLoading(true);
  //   setError("");

  //   try {
  //     console.log(passkeys);
  //     // Get registration options from server
  //     const optionsResponse = await fetch("/api/passkey/registration-options", {
  //       method: "POST",
  //       // headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ email, passkeys: [...passkeys] }),
  //     });
  //     console.log(optionsResponse);

  //     if (!optionsResponse.ok) {
  //       throw new Error("Failed to get registration options");
  //     }

  //     const { options, user } = await optionsResponse.json();
  //     setUsers(
  //       users.set(email, {
  //         id: Date.now().toString(),
  //         email,
  //         displayName: email.split("@")[0],
  //         currentChallenge: options.challenge,
  //       })
  //     );

  //     // Start WebAuthn registration
  //     const attResp = await startRegistration(options);

  //     console.log(attResp, options, user, passkeys);

  //     // Verify registration with server
  //     const verificationResponse = await fetch(
  //       "/api/passkey/registration-verify",
  //       {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({
  //           email,
  //           response: attResp,
  //           user: users.get(email),
  //           passkeys,
  //         }),
  //       }
  //     );

  //     const verificationResult = await verificationResponse.json();
  //     console.log(verificationResult);

  //     if (verificationResult.verified) {
  //       setPasskeys(
  //         passkeys.set(
  //           verificationResult?.userPasskeys[0]?.userId,
  //           verificationResult?.userPasskeys
  //         )
  //       );
  //       // Sign in the user
  //       console.log("verified now need to call signin api", passkeys);
  //       return;
  //       // const result = await signIn("passkey", {
  //       //   email,
  //       //   response: JSON.stringify(attResp),
  //       //   type: "registration",
  //       //   redirect: false,
  //       // });

  //       // if (result?.error) {
  //       //   setError("Registration successful but sign-in failed");
  //       // } else {
  //       //   setError("");
  //       //   setEmail("");
  //       // }
  //     } else {
  //       setError("Passkey registration failed");
  //     }
  //   } catch (err: any) {
  //     console.error("Registration error:", err);
  //     if (err.name === "NotSupportedError") {
  //       setError("Passkeys are not supported on this device/browser");
  //     } else if (err.name === "NotAllowedError") {
  //       setError("Registration was cancelled or not allowed");
  //     } else {
  //       setError("Registration failed. Please try again.");
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const handleSignIn = async () => {
  //   if (!email) {
  //     setError("Please enter an email address");
  //     return;
  //   }

  //   setLoading(true);
  //   setError("");

  //   const user = users.get(email);
  //   console.log(
  //     "handleSignin --- ",
  //     users,
  //     user,
  //     passkeys,
  //     passkeys.get(user.id)
  //   );
  //   try {
  //     // Get authentication options from server
  //     const optionsResponse = await fetch(
  //       "/api/passkey/authentication-options",
  //       {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({
  //           user,
  //           userPasskeys: passkeys.get(user.id),
  //         }),
  //       }
  //     );

  //     if (!optionsResponse.ok) {
  //       if (optionsResponse.status === 404) {
  //         setError("No passkey found for this email. Please register first.");
  //       } else {
  //         throw new Error("Failed to get authentication options");
  //       }
  //       return;
  //     }

  //     const options = await optionsResponse.json();

  //     setUsers(
  //       users.set(email, { ...user, currentChallenge: options.challenge })
  //     );

  //     // Start WebAuthn authentication
  //     const asseResp = await startAuthentication(options);

  //     const userPasskeys = passkeys?.get(user.id) || [];
  //     const credential = userPasskeys?.find(pk => pk.id === asseResp.id);
  //     console.log(userPasskeys, credential, asseResp, users.get(email));
  //     // Verify authentication with server
  //     const verificationResponse = await fetch(
  //       "/api/passkey/authentication-verify",
  //       {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({
  //           response: asseResp,
  //           user: users.get(email),
  //           credential,
  //         }),
  //       }
  //     );

  //     const verificationResult = await verificationResponse.json();

  //     if (verificationResult.verified) {
  //       // Sign in the user
  //       console.log("signin success -- ", verificationResult);
  //       return;
  //       // const result = await signIn("passkey", {
  //       //   email,
  //       //   response: JSON.stringify(asseResp),
  //       //   type: "authentication",
  //       //   redirect: false,
  //       // });
  //       // if (result?.error) {
  //       //   setError("Authentication successful but sign-in failed");
  //       // } else {
  //       //   setError("");
  //       //   setEmail("");
  //       // }
  //     } else {
  //       setError("Authentication failed");
  //     }
  //   } catch (err: any) {
  //     console.error("Authentication error:", err);
  //     if (err.name === "NotSupportedError") {
  //       setError("Passkeys are not supported on this device/browser");
  //     } else if (err.name === "NotAllowedError") {
  //       setError("Authentication was cancelled or not allowed");
  //     } else {
  //       setError("Authentication failed. Please try again.");
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  // const { data: session, status } = useSession();
  const [email, setEmail] = useState("");
  const [passkeys, setPasskeys] = useState(
    new Map<string, PasskeyCredential[]>()
  );
  const [users, setUsers] = useState(new Map());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async () => {
    if (!email) {
      setError("Please enter an email address");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Convert Map to array for JSON serialization
      const passkeyArray = Array.from(passkeys.entries());

      const optionsResponse = await fetch("/api/passkey/registration-options", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, passkeys: passkeyArray }),
      });
      console.log(optionsResponse);

      if (!optionsResponse.ok) {
        throw new Error("Failed to get registration options");
      }

      const { options, user } = await optionsResponse.json();

      // Store user with proper state update
      setUsers(prevUsers => {
        const newUsers = new Map(prevUsers);
        newUsers.set(email, {
          id: user.id,
          email,
          displayName: email.split("@")[0],
          currentChallenge: options.challenge,
        });
        return newUsers;
      });

      const attResp = await startRegistration(options);
      console.log(attResp, options, user, passkeyArray);

      const verificationResponse = await fetch(
        "/api/passkey/registration-verify",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            response: attResp,
            user: { ...user, currentChallenge: options.challenge },
          }),
        }
      );

      const verificationResult = await verificationResponse.json();
      console.log(verificationResult);

      if (verificationResult.verified) {
        // Update passkeys with proper state update
        setPasskeys(prevPasskeys => {
          const newPasskeys = new Map(prevPasskeys);
          newPasskeys.set(user.id, verificationResult.userPasskeys);
          return newPasskeys;
        });
        console.log("verified now need to call signin api", passkeyArray);
        setError("");
        // Handle success via UI state instead of alert
        setError("");
      } else {
        setError("Passkey registration failed");
      }
    } catch (err: unknown) {
      console.error("Registration error:", err);
      const e = err as { name?: string };
      if (e?.name === "NotSupportedError") {
        setError("Passkeys are not supported on this device/browser");
      } else if (e?.name === "NotAllowedError") {
        setError("Registration was cancelled or not allowed");
      } else {
        setError("Registration failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async () => {
    if (!email) {
      setError("Please enter an email address");
      return;
    }

    setLoading(true);
    setError("");

    const user = users.get(email);
    console.log(
           "handleSignin --- ",
           users,
           user,
           passkeys,
           passkeys.get(user.id)
         );

    if (!user) {
      setError("No user found. Please register first.");
      setLoading(false);
      return;
    }

    try {
      const userPasskeys = passkeys.get(user.id) || [];

      if (userPasskeys.length === 0) {
        setError("No passkeys found for this user. Please register first.");
        setLoading(false);
        return;
      }

      const optionsResponse = await fetch(
        "/api/passkey/authentication-options",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user,
            userPasskeys,
          }),
        }
      );

      if (!optionsResponse.ok) {
        if (optionsResponse.status === 404) {
          setError("No passkey found for this email. Please register first.");
        } else {
          throw new Error("Failed to get authentication options");
        }
        return;
      }

      const options = await optionsResponse.json();

      // Update user with challenge
      setUsers(prevUsers => {
        const newUsers = new Map(prevUsers);
        newUsers.set(email, { ...user, currentChallenge: options.challenge });
        return newUsers;
      });

      const asseResp = await startAuthentication(options);
      const credential = userPasskeys.find(pk => pk.id === asseResp.id);
      console.log(userPasskeys, credential, asseResp, users);
      if (!credential) {
        setError("Credential not found for this response");
        return;
      }

      const verificationResponse = await fetch(
        "/api/passkey/authentication-verify",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            response: asseResp,
            user: { ...user, currentChallenge: options.challenge },
            credential,
          }),
        }
      );

      const verificationResult = await verificationResponse.json();

      if (verificationResult.verified) {
        alert("verification Successful")
        console.log("signin success -- ", verificationResult);
        setError("");
        // Handle success via UI state instead of alert
        setError("");
      } else {
        setError("Authentication failed");
      }
    } catch (err: unknown) {
      console.error("Authentication error:", err);
      const e = err as { name?: string };
      if (e?.name === "NotSupportedError") {
        setError("Passkeys are not supported on this device/browser");
      } else if (e?.name === "NotAllowedError") {
        setError("Authentication was cancelled or not allowed");
      } else {
        setError("Authentication failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  

  // if (status === "loading") {
  //   return <div className="p-6">Loading...</div>;
  // }

  // if (session) {
  //   return (
  //     <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
  //       <h2 className="text-2xl font-bold mb-4">Welcome!</h2>
  //       <p className="mb-4">Signed in as: {session.user?.email}</p>
  //       <button
  //         onClick={handleSignOut}
  //         className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
  //       >
  //         Sign Out
  //       </button>
  //     </div>
  //   );
  // }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Passkey Authentication</h2>

      <div className="mb-4">
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Email Address
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          disabled={loading}
        />
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      <div className="space-y-3">
        <button
          onClick={handleSignIn}
          disabled={loading || !email}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Processing..." : "Sign In with Passkey"}
        </button>

        <button
          onClick={handleRegister}
          disabled={loading || !email}
          className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Processing..." : "Register New Passkey"}
        </button>
      </div>

      <div className="mt-6 text-sm text-gray-600">
        <p className="mb-2">
          <strong>How it works:</strong>
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            First time? Click &quot;Register New Passkey&quot; to create your
            passkey
          </li>
          <li>
            Returning? Click &quot;Sign In with Passkey&quot; to authenticate
          </li>
          <li>Your device will prompt you to use biometrics or PIN</li>
        </ul>
      </div>
    </div>
  );
}
