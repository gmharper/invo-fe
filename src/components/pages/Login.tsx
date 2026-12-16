import { memo, useContext, useEffect, useReducer, useState } from "react";
import { useNavigate } from "react-router";

// SCRIPTS
import { login } from "@/scripts/auth/login";
import { authenticate, checkUserExists } from "@/scripts/auth/validation";

// COMPONENTS
import { Background, Shapes } from "../background";
import { ExternalCard, containerStyling, inputStyling, pStyling } from "./Register";

import { AppContext } from "@/App";

const PageLogin = memo(function PageLogin({}:{}) {
    const { setIsLoggedIn, setLoggedInUsername, status, setStatus } = useContext(AppContext)
    const navigate = useNavigate();

    const [usernameInput, setUsernameInput] = useState<string|null>(null);
    const [passwordInput, setPasswordInput] = useState<string|null>(null);
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [keepLoggedIn, setKeepLoggedIn] = useState<boolean>(false);

    const errorsReducer = (state:any, action:any) => {
        const newState = { ...state };
        for (const key in action) {
            if (key in newState) newState[key] = action[key];
        };

        return newState;
    };

    const [errors, setErrors] = useReducer(errorsReducer, {
        nameError: null,
        passwordError: null,
        termsError: null,
        nameExists: null
    });

    const [filled, setFilled] = useState<boolean>(false);

    const validateName = (input:string|null) => {
        if (!input || input==="") setErrors({ nameError:"Name field must not be empty." });
    };

    const validatePassword = (input:string|null) => {
        if (!input || input==="") setErrors({ passwordError:"Password field must not be empty." });
    };

    const onSubmit = async () => {
        // validate username
        // validate email
        // validate password

        if (!usernameInput || !passwordInput) return;
        if (Object.values(errors).some((error) => {
            return error !== null
        })) return;

        const userExists = await checkUserExists(usernameInput)
        if (!userExists) {

        }

        login(usernameInput, passwordInput, setIsLoggedIn, setLoggedInUsername, status, setStatus);
        navigate("/dashboard");
    };

    useEffect(() => {
        if (usernameInput && usernameInput.length > 0
            && passwordInput && passwordInput.length > 0
        ) setFilled(true);
        else setFilled(false)
    }, [usernameInput, passwordInput]);

    return (
        <div className='relative flex w-full h-full justify-center'>
            <Background speed={1.0} smoke dots shapes />
            <Shapes />

            <div className='relative flex w-full h-full pt-16 justify-center'>
                <div className={containerStyling}>
                    <div className='flex flex-col w-full space-y-1 items-center'>
                        <h2 className='text select-none'>Sign in</h2>

                        <div className='flex flex-row space-x-1'>
                            <p className='text text-sm select-none'>or</p> 
                            <p className='text text-sm font-bold hover:underline cursor-pointer select-none'
                                onClick={() => { navigate('/register') }}
                            >
                                create account
                            </p>
                        </div>
                    </div>

                    <div className='flex flex-col w-full px-8 space-y-4'>
                        <div className='flex flex-row w-full'>
                            {/* USERNAME */}
                            <input className={inputStyling}
                                type={'text'}
                                placeholder={"enter username or email..."}
                                value={usernameInput ?? ""}
                                onChange={(e:any) => { 
                                    setUsernameInput(e.target.value); 
                                    validateName(e.target.value);
                                }}
                            />

                            <div className='flex w-32 cursor-pointer ring-1 rounded-md'
                                onClick={() => {
                                    checkUserExists(usernameInput ?? "")
                                        .then((response) => {
                                            if (response) setErrors({ nameExists:true })
                                            else setErrors({ nameExists:false });
                                        })
                                }}
                            >
                                <p className='text-xs'>Does this user exist?</p>
                            </div>
                        </div>



                        {/* PASSWORD */}
                        <div className='flex flex-row w-full'>
                            <input className={inputStyling}
                                type={'password'}
                                placeholder={"enter password..."}
                                value={passwordInput ?? ""}
                                onChange={(e:any) => { 
                                    setPasswordInput(e.target.value); 
                                    validatePassword(e.target.value);
                                }}
                            />

                            <input 
                                type={"checkbox"}
                                checked={showPassword}
                                onChange={() => { setShowPassword(!showPassword) }}
                            />
                            <div className='flex w-32 cursor-pointer ring-1 rounded-md items-center justify-center'
                                onClick={(() => {
                                    authenticate(usernameInput ?? "", passwordInput ?? "")
                                        .then(() => {

                                        })
                                })}
                            >
                                <p className='text-xs'>Validate user</p>
                            </div>
                        </div>
                        

                        {/* KEEP LOGGED IN */}
                        <div className='flex flex-row w-full h-8 space-x-1 cursor-pointer'>
                            <input className='cursor-pointer'
                                type={'checkbox'}
                                checked={keepLoggedIn}
                                onChange={() => {
                                    setKeepLoggedIn(!keepLoggedIn)
                                }}
                            />

                            <p className={pStyling +'text-sm'}>{"Keep me logged in"}</p>
                        </div>

                        <div className='flex w-full h-10 items-center justify-center'>
                            <div className={'flex w-32 h-full ring-1 rounded-md ' +(filled? 'bg-green-500 cursor-pointer' : 'panel2 ')}
                                style={{ opacity: filled? "100%" : "40%" }}
                                onClick={() => {
                                    onSubmit();
                                }}
                            >
                                <p className='text flex w-full h-full items-center justify-center select-none'>Submit</p>
                            </div>
                        </div>
                    </div>

                    <div className='divider flex w-full min-h-[1px] h-[1px]' />

                    <div className='flex flex-col flex w-full px-8 space-y-4 items-center justify-center'>
                        <ExternalCard brand={'google'} text={'Sign up with Google'} />
                        <ExternalCard brand={'apple'} text={'Sign up with Apple'} />
                        <ExternalCard brand={'github'} text={'Sign up with Github'} />
                    </div>
                </div>
            </div>
        </div>
    )
});

export default PageLogin;