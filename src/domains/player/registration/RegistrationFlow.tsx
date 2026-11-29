
import { useState } from "react";

type RegistrationStep = "nickname" | "avatar" | "pin" | "confirm";

type RegistrationFlowProps = {
    onBack: () => void;
};

function RegistrationFlow({ onBack }: RegistrationFlowProps) {
    const [step, setStep] = useState<RegistrationStep>("nickname");
    const [nickname, setNickname] = useState("");

    const isNicknameValid =
        nickname.trim().length >= 3 &&
        nickname.trim().length <= 20;

    return (
        <section className="flex flex-col items-center gap-6">

            {step === "nickname" && (
                <>
                    <h1 className="text-3xl">
                        Choose Your Nickname
                    </h1>

                    <p>Every player needs an identity.</p>

                    <input
                        type="text"
                        aria-label="Nickname"
                        placeholder="Enter your nickname"
                        value={nickname}
                        maxLength={20}
                        onChange={(e) => setNickname(e.target.value)}
                        className="bg-deep-ocean border border-silver-slate rounded-lg px-4 py-3"
                    />

                    <p>{nickname.length}/20 characters</p>

                    <button
                        disabled={!isNicknameValid}
                        onClick={() => {
                            setNickname(nickname.trim());
                            setStep("avatar");
                        }}
                        className="bg-sapphire px-8 py-3 rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Continue
                    </button>

                    <button
                        onClick={onBack}
                        className="bg-blue-violet px-6 py-2 rounded-lg cursor-pointer"
                    >
                        Back
                    </button>
                </>
            )}

            {step === "avatar" && (
                <>
                    <h1 className="text-3xl">
                        Customize Your Avatar
                    </h1>

                    <p>Welcome, {nickname}!</p>

                    <button
                        onClick={() => setStep("nickname")}
                        className="bg-sapphire px-6 py-2 rounded-lg cursor-pointer"
                    >
                        Back
                    </button>
                </>
            )}

        </section>
    );
}

export default RegistrationFlow;
