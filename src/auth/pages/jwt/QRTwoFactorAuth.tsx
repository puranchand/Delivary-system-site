import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toAbsoluteUrl } from '@/utils';
import { KeenIcon } from '@/components';
import { CopyToClipboard } from 'react-copy-to-clipboard';


const QRTwoFactorAuth = () => {
  const [codeInputs, setCodeInputs] = useState(Array(6).fill(''));
  const [copyValue, setCopyValue] = useState("YFH77VKVUSHF774920001BVJAPLSKKSAQ");
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  console.log(location.state?.from?.pathname, location.state, "location.state?.from?.pathname")
  const redirectLocation: string = '/';

  const handleSubmit = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      navigate(redirectLocation)
    }, 10)
  }

  const handleCopyClipboard = (value: string, isCopied: boolean) => {
    setCopyValue(value)
    setCopied(isCopied);
  };
  
  return (
    <div className="card max-w-[370px] w-full max-h-[471px] h-full">
      <form className="card-body flex flex-col gap-3 pt-5 pb-2 px-1 justify-center"
         
      >
        <img
          src={toAbsoluteUrl('/media/illustrations/two-factor-authentication.svg')}
          className="h-[100px] w-auto mb-2"
          alt="two-factor-authentication"
        />
        {/* <img
          src={toAbsoluteUrl('/media/illustrations/two-factor-authentication.svg')}
          className="light:hidden h-[100px] w-auto mb-2"
          alt="two-factor-authentication"
        /> */}

        <div className="text-center mb-1">
          <h3 className="text-lg font-medium text-gray-900">Two-factor authentication</h3>
        </div>

        <div className="flex flex-wrap justify-center gap-2.5">
          <img
            src={toAbsoluteUrl('/media/illustrations/qr-code.svg')}
            className="h-[100px] w-auto mb-2"
            alt="qr-code"
          />
        </div>

        <div className="text-center mb-0 leading-tight">
          <span className="text-xss text-gray-700 block">Scan the QR Code using any authentication application on your phone</span>
          <span className="text-xss text-gray-700 block">
            (e.g. <span className='text-sky-600	'>Google Authenticator, Duo Mobile, Authy</span>) or enter the following code:
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-2.5">
        <input 
          className='text-xss max-w-[207px] w-full'
          value={copyValue}
          onChange={({target: {value}}) => handleCopyClipboard(value, false)} 
        />
        <CopyToClipboard 
          text={copyValue}
          onCopy={() => setCopied(true)}>
           <img
          src={toAbsoluteUrl('/media/app/clip-to-copy.svg')}
          className="h-[20px] w-auto mb-0 cursor-pointer"
          alt="clip-to-copy"
        />
        </CopyToClipboard>
        </div>
        <div className="flex flex-wrap justify-center gap-2.5">
          <button className="btn btn-primary flex justify-center max-w-[300px] w-full" onClick={handleSubmit}>Continue</button>
        </div>
      </form>
    </div>
  )
};

export { QRTwoFactorAuth };
