
import { useState } from "react";
import loginBackground from "../assets/backgroundthemes/Moonlit Gothic Gate to the Castle.png";

type LoginMode = "welcome" | "register" | "recover";

function LoginPage() {
    const [mode, setMode] = useState<LoginMode>("welcome");

    return (
        <main
            className="min-h-screen flex flex-col items-center justify-center bg-deep-ocean bg-cover bg-center bg-no-repeat text-frosted-silver gap-6"
            style={{ backgroundImage: `url("${loginBackground}")` }}
        >

            {mode === "welcome" && (
                <>
                    <h1 className="text-4xl text-center">
                        Welcome to Mafia Caelestis
                    </h1>

                    <button
                        onClick={() => setMode("register")}
                        className="bg-sapphire px-8 py-3 rounded-lg cursor-pointer"
                    >
                        Create an Account
                    </button>

                    <p>Already have an account?</p>

                    <button
                        onClick={() => setMode("recover")}
                        className="bg-blue-violet px-8 py-3 rounded-lg cursor-pointer"
                    >
                        Recover Account
                    </button>
                </>
            )}

            {mode === "register" && (
                <>
                    <h1 className="text-3xl">
                        Create Your Account
                    </h1>

                    <p>Registration process</p>

                    <button
                        onClick={() => setMode("welcome")}
                        className="bg-sapphire px-6 py-2 rounded-lg cursor-pointer"
                    >
                        Back
                    </button>
                </>
            )}

            {mode === "recover" && (
                <>
                    <h1 className="text-3xl">
                        Recover Your Account
                    </h1>

                    <p>Account recovery process</p>

                    <button
                        onClick={() => setMode("welcome")}
                        className="bg-sapphire px-6 py-2 rounded-lg cursor-pointer"
                    >
                        Back
                    </button>
                </>
            )}

        </main>
    );
}

export default LoginPage;
