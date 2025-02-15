import { type MouseEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { KeenIcon } from '@/components';
import { toAbsoluteUrl } from '@/utils';
import { useAuthContext } from '@/auth';
import { useLayout } from '@/providers';
import { Alert } from '@/components';
import { GoogleReCaptchaProvider, GoogleReCaptchaCheckbox } from '@google-recaptcha/react';
import axios from 'axios';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import QRCode from 'react-qr-code';
import { makeUniqueId } from '@/lib/utils';


const loginSchema = Yup.object().shape({
  email: Yup.string()
    .email('Wrong email format')
    .min(3, 'Minimum 3 symbols')
    .max(50, 'Maximum 50 symbols')
    .required('Email is required'),
  password: Yup.string()
    .min(3, 'Minimum 3 symbols')
    .max(50, 'Maximum 50 symbols')
    .required('Password is required'),
  remember: Yup.boolean()
});

const initialValues = {
  email: 'demo@keenthemes.com',
  password: 'demo1234',
  remember: false
};


const LoginToQr = () => {

  const randomQrCode = makeUniqueId(26);
  const [token, setToken] = useState();
  const [isVerified, setIsVerified] = useState(false);
  const [codeInputs, setCodeInputs] = useState(Array(6).fill(''));
  const [copyValue, setCopyValue] = useState(randomQrCode);
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [loading, setLoading] = useState(false);
  const { login } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();
  const from =  '/dashboard/operations';
//   const from = '/auth/2fa';
  const [showPassword, setShowPassword] = useState(false);
  const { currentLayout } = useLayout();

  const handleVerify = (value:any) => {
    console.log(value, "909009")
    if(value){
      setToken(value)
      setIsVerified(true); // Captcha solved successfully
    }else{
      setIsVerified(false); // Captcha failed or reset
    }
  }

  const handleCopyClipboard = (value: string, isCopied: boolean) => {
    setCopyValue(value)
    setCopied(isCopied);
  };

  const formik = useFormik({
    initialValues,
    onSubmit: async (initialValues, { setStatus, setSubmitting }) => {
      setLoading(true);
      // handleSubmit();
      try {
        if (!login) {
          throw new Error('JWTProvider is required for this form.');
        }

        await login(initialValues.email, initialValues.password);

        // if (values.remember) {
          localStorage.setItem('email', initialValues.email);
        // } else {
        //   localStorage.removeItem('email');
        // }

        navigate(from);
      } catch {
        setStatus('The login details are incorrect');
        setSubmitting(false);
      }
      setLoading(false);
    }
  });

  const togglePassword = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setShowPassword(!showPassword);
  };

  return (
    <div className="card max-w-[370px] w-full max-h-[471px] h-full">
      <form className="card-body flex flex-col gap-3 pt-5 pb-2 px-1 justify-center"
         onSubmit={formik.handleSubmit}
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
          {/* <img
            src={toAbsoluteUrl('/media/illustrations/qr-code.svg')}
            className="h-[100px] w-auto mb-2"
            alt="qr-code"
          /> */}
          <QRCode value={copyValue} className="h-[100px] w-auto mb-2"/>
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
          <button className="btn btn-primary flex justify-center max-w-[300px] w-full">Continue</button>
        </div>
      </form>
    </div>
  );
};

export { LoginToQr };
