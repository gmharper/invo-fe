import { memo, useEffect, useState } from "react";

// COMPONENTS
import { Background, Shapes } from "../background";
import { GoogleIcon, Apple, GithubIcon } from "brand-logos";
import { useNavigate } from "react-router";

export const containerStyling = 'bar flex flex-col w-100 h-160 ring-1 rounded-xl space-y-4 py-16 items-center';
export const inputStyling = 'input flex w-full h-8 text-sm ring-1 rounded-md px-2';
export const pStyling = 'text flex h-full items-center select-none ';

export const ExternalCard = memo(function ExternalCard({ brand, text, handleClick }:{ brand?:string, text:string, handleClick?:()=>void }) {
    const brands:Record<string, any> = {
        'google':       { name:'Google', icon:<GoogleIcon className='flex w-6 h-full items-center justify-center'/> },
        'apple':        { name:'Apple', icon:<Apple className='flex w-6 h-full items-center justify-center'/> },
        'github':       { name:'Github', icon:<GithubIcon className='flex w-6 h-full items-center justify-center'/> }
    };

    return (
        <div className='flex flex-row w-64 h-10 ring-1 rounded-md bg-white justify-center space-x-2 cursor-pointer'
            onClick={() => { if (handleClick) handleClick() }}
        >
            { (brand && brands[brand].icon) ?? <></> }
            <p className={'flex h-full text-black font-bold text-sm items-center justify-center select-none'}>{text}</p>
        </div>
    )
});

export const PageRegister = memo(function PageRegister() {
    const navigate = useNavigate();

    const [usernameInput, setUsernameInput] = useState<string|null>(null);
    const [emailInput, setEmailInput] = useState<string|null>(null);
    const [passwordInput, setPasswordInput] = useState<string|null>(null);
    const [agreementInput, setAgreementInput] = useState<boolean>(false);

    const [filled, setFilled] = useState<boolean>(false);

    const onSubmit = () => {
        // validate username
        // validate email
        // validate password

        if (!agreementInput) return;
    };

    useEffect(() => {
        if (usernameInput && usernameInput.length > 0
            && emailInput && emailInput.length > 0
            && passwordInput && passwordInput.length > 0
            && agreementInput
        ) setFilled(true);
        else setFilled(false)
    }, [usernameInput, emailInput, passwordInput, agreementInput]);

    return (
        <div className='relative flex w-full h-full justify-center'>
            <Background speed={1.0} smoke dots shapes />
            <Shapes />

            <div className='relative flex w-full h-full pt-16 justify-center'>
                <div className={containerStyling}>
                    <div className='flex flex-col w-full space-y-1 items-center'>
                        <h2 className='text select-none'>Create account</h2>

                        <div className='flex flex-row space-x-1'>
                            <p className='text text-sm select-none'>or</p> 
                            <p className='text text-sm font-bold hover:underline cursor-pointer select-none'
                                onClick={() => { navigate('/login') }}
                            >
                                sign in
                            </p>
                        </div>
                    </div>

                    <p className='text select-none'>Unlock the full capabilities of invo for free.</p>

                    <div className='flex flex-col w-full px-8 space-y-4'>
                        <input className={inputStyling}
                            type={'text'}
                            placeholder={"enter username..."}
                            value={usernameInput ?? ""}
                            onChange={(e:any) => { setUsernameInput(e.target.value); }}
                        />

                        <input className={inputStyling}
                            type={'email'}
                            placeholder={"enter email..."}
                            value={emailInput ?? ""}
                            onChange={(e:any) => { setEmailInput(e.target.value); }}
                        />

                        <input className={inputStyling}
                            type={'password'}
                            placeholder={"enter password..."}
                            value={passwordInput ?? ""}
                            onChange={(e:any) => { setPasswordInput(e.target.value); }}
                        />

                        <div className='flex flex-row w-full h-8 space-x-1 cursor-pointer'
                            onClick={(e:any) => { 
                                e.stopPropagation();
                                e.preventDefault();
                                
                                setAgreementInput(!agreementInput);
                            }}
                        >
                            <input className='cursor-pointer'
                                type={'checkbox'}
                                checked={agreementInput}
                            />

                            <p className={pStyling +'text-sm'}>{"Agree to "}</p>
                            <p className={pStyling +'text-sm font-bold hover:underline'}>{"terms and conditions"}</p>
                            <p className={pStyling +'text-sm'}>{" and "}</p>
                            <p className={pStyling +'text-sm font-bold hover:underline'}>{"privacy policy"}</p>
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