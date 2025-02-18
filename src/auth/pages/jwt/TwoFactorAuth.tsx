import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toAbsoluteUrl } from '@/utils';
import { KeenIcon, ScreenLoader } from '@/components';

const TwoFactorAuth = () => {
  const [codeInputs, setCodeInputs] = useState(Array(6).fill(''));
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const updatedInputs = [...codeInputs];
    updatedInputs[index] = value;
    setCodeInputs(updatedInputs);
  };


  const navigate = useNavigate();
  const location = useLocation();
  console.log(location.state?.from?.pathname, location.state, "location.state?.from?.pathname")
  const redirectLocation: string = '/auth/2faqr';

  const handleSubmit = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      navigate(redirectLocation)
    }, 1000)

  }

  useEffect(() => {
    document.querySelectorAll('input').forEach((input:any) => {
      input.addEventListener("keydown", function(event:any) {
        input.oninput = function() {
          let { nextElementSibling }:any = this;
          while (nextElementSibling && nextElementSibling.tagName !== 'INPUT') {
            nextElementSibling = nextElementSibling.nextElementSibling;
            nextElementSibling.focus();
          }
          if (nextElementSibling) {
            nextElementSibling.focus();
          }
        }

        // Number 13 is the "Enter" key on the keyboard
        if (event.keyCode === 13 || input.value.length == 1) {
          // Focus on the next sibling
          input.nextElementSibling.focus()
        }
        if( event.keyCode == 8)
          {
            if (input.previousElementSibling != null)
            {
                input.previousElementSibling.focus();
            }
          }
      });

     
    });
  }, [])


  if (isLoading) {
    return <ScreenLoader />;
  }

  return (
    <div className="card max-w-[370px] w-full max-h-[471px] h-full">
      <form className="card-body flex flex-col gap-5 py-10 px-8 justify-center">
        <img
          src={toAbsoluteUrl('/media/illustrations/two-factor-authentication.svg')}
          className="dark:hidden h-20 mb-2"
          alt=""
        />
        <img
          src={toAbsoluteUrl('/media/illustrations/two-factor-authentication.svg')}
          className="light:hidden h-20 mb-2"
          alt=""
        />

        <div className="text-center mb-2">
          <h3 className="text-lg font-medium text-gray-900 mb-5">Two-factor authentication</h3>
          <div className="flex flex-col">
            <span className="text-2sm text-gray-700 mb-1.5">
              Enter six digit verification code shown on the app
            </span>
            {/* <a href="#" className="text-sm font-medium text-gray-900">
              ****** 7859
            </a> */}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2.5">
          {codeInputs.map((value, index) => (
            <input
              key={index}
              type="text"
              maxLength={1}
              className="input focus:border-primary-clarity focus:ring focus:ring-primary-clarity size-10 shrink-0 px-0 text-center"
              value={value}
              onChange={(e) => handleInputChange(index, e.target.value)}
            />
          ))}
        </div>

        {/* <div className="flex items-center justify-center mb-2">
          <span className="text-xs text-gray-700 me-1.5">Didn’t receive a code? (37s)</span>
          <Link to="/auth/classic/login" className="text-xs link">
            Resend
          </Link>
        </div> */}

        <button className="btn btn-primary flex justify-center max-w-[300px] w-full" onClick={handleSubmit}>Continue</button>

        {/* <Link
          to="/auth/login"
          className="flex items-center justify-center text-sm gap-2 text-gray-700 hover:text-primary"
        >
          <KeenIcon icon="black-left" />
          Back to Login
        </Link> */}
      </form>
    </div>
  );
};

export { TwoFactorAuth };
