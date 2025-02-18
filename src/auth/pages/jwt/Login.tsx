import { type MouseEvent, useCallback, useMemo, useRef, useState } from 'react';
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


const loginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Required'),
  // Yup.string()
  //   .email('Wrong email format')
  //   .min(3, 'Minimum 3 symbols')
  //   .max(50, 'Maximum 50 symbols')
  //   .required('Email is required'),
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

const Login = () => {
  let recaptchaRef: any = useRef();
  const [capchaToken, setCapchaToken] = useState("");
  const [isVerified, setIsVerified] = useState(false);

  const [loading, setLoading] = useState(false);
  const { login } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();
  // const from = location.state?.from?.pathname || '/';
  const from = '/auth/2fa';
  const [showPassword, setShowPassword] = useState(false);
  const { currentLayout } = useLayout();
  const [callback, setcallback] = useState("")

  

  const handleSubmit: any = async (e: any) => {
    const secretKey = '6Le7wb4qAAAAAEYl8F0ODLzzP_C_GQE8cX_I29tm'; // Your secret key from Google reCAPTCHA

    try {
      const response = await axios.post(`https://www.google.com/recaptcha/api/siteverify`, null, {
        params: {
          secret: secretKey,
          response: capchaToken,
        },
      });

      const { success, score } = response.data;
      if (success) {
        console.log(success, "success")
        // res.json({ message: 'reCAPTCHA verified successfully', score });
      } else {
        console.log("error")
        // res.status(400).json({ message: 'reCAPTCHA verification failed', error: response.data['error-codes'] });
      }
    } catch (error) {
      console.log("something went wrong")
      // res.status(500).json({ message: 'Server error', error: error.message });
    }
  };

  // const handleRecaptcha = useCallback((value: any) => {
    // if (value) {
    //   setIsVerified(true); // Captcha solved successfully
    // } else {
    //   setIsVerified(false); // Captcha failed or reset
    // }
  //   useMemo(() => {
  //     setCapchaToken(value)
  //   }, [capchaToken]);

  // }, []);

  const handleRecaptcha = useCallback((capchaToken: string) => {
    setCapchaToken(capchaToken || '');
  }, []);

  console.log(capchaToken, "capchaToken--->12")

  const formik = useFormik({
    initialValues,
    validationSchema: loginSchema,
    onSubmit: async (values, { setStatus, setSubmitting }) => {
      setLoading(true);
      // handleSubmit();
      try {
        if (!login) {
          throw new Error('JWTProvider is required for this form.');
        }

        await login(values.email, values.password);

        if (values.remember) {
          localStorage.setItem('email', values.email);
        } else {
          localStorage.removeItem('email');
        }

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
    <GoogleReCaptchaProvider
      type="v2-checkbox"
      siteKey="6Le7wb4qAAAAALEp3IUIhmHoRqJ6YaxCVUn1KUnq"
    >
      <div className="card max-w-[370px] w-full max-h-[471px] h-full">
        <form
          className="card-body flex flex-col gap-5 p-10 justify-center"
          onSubmit={formik.handleSubmit}
        >
          <div className="text-center mb-2.5">
            <h3 className="text-lg font-normal text-gray-900 leading-none mb-2.5">Sign in</h3>
            {/* <div className="flex items-center justify-center font-medium">
            <span className="text-2sm text-gray-600 me-1.5">Need an account?</span>
            <Link
              to={currentLayout?.name === 'auth-branded' ? '/auth/signup' : '/auth/classic/signup'}
              className="text-2sm link"
            >
              Sign up
            </Link>
          </div> */}
          </div>

          {/* <div className="grid grid-cols-2 gap-2.5">
          <a href="#" className="btn btn-light btn-sm justify-center">
            <img
              src={toAbsoluteUrl('/media/brand-logos/google.svg')}
              className="size-3.5 shrink-0"
            />
            Use Google
          </a>

          <a href="#" className="btn btn-light btn-sm justify-center">
            <img
              src={toAbsoluteUrl('/media/brand-logos/apple-black.svg')}
              className="size-3.5 shrink-0 dark:hidden"
            />
            <img
              src={toAbsoluteUrl('/media/brand-logos/apple-white.svg')}
              className="size-3.5 shrink-0 light:hidden"
            />
            Use Apple
          </a>
        </div> */}

          {/* <div className="flex items-center gap-2">
          <span className="border-t border-gray-200 w-full"></span>
          <span className="text-2xs text-gray-500 font-medium uppercase">Or</span>
          <span className="border-t border-gray-200 w-full"></span>
        </div> */}

          {/* <Alert variant="primary">
          Use <span className="font-semibold text-gray-900">demo@keenthemes.com</span> username and{' '}
          <span className="font-semibold text-gray-900">demo1234</span> password.
        </Alert> */}

          {formik.status && <Alert variant="danger">{formik.status}</Alert>}

          <div className="flex flex-col gap-1">
            <label className="form-label text-gray-900">Email</label>
            <label className="input">
              <input
                placeholder="Enter username"
                autoComplete="off"
                {...formik.getFieldProps('email')}
                className={clsx('form-control', {
                  'is-invalid': formik.touched.email && formik.errors.email
                })}
              />
            </label>
            {formik.touched.email && formik.errors.email && (
              <span role="alert" className="text-danger text-xs mt-1">
                {formik.errors.email}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-1">
              <label className="form-label text-gray-900">Password</label>
              <Link
                to={
                  currentLayout?.name === 'auth-branded'
                    ? '/auth/reset-password'
                    : '/auth/classic/reset-password'
                }
                className="text-2sm link shrink-0"
              >
                Forgot Password?
              </Link>
            </div>
            <label className="input">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter Password"
                autoComplete="off"
                {...formik.getFieldProps('password')}
                className={clsx('form-control', {
                  'is-invalid': formik.touched.password && formik.errors.password
                })}
              />
              <button className="btn btn-icon" onClick={togglePassword}>
                <KeenIcon icon="eye" className={clsx('text-gray-500', { hidden: showPassword })} />
                <KeenIcon
                  icon="eye-slash"
                  className={clsx('text-gray-500', { hidden: !showPassword })}
                />
              </button>
            </label>
            {formik.touched.password && formik.errors.password && (
              <span role="alert" className="text-danger text-xs mt-1">
                {formik.errors.password}
              </span>
            )}
          </div>

          <label className="checkbox-group">
            <input
              className="checkbox checkbox-sm"
              type="checkbox"
              {...formik.getFieldProps('remember')}
            />
            <span className="checkbox-label">Remember me</span>
          </label>

          <div className="captcha" style={{ transform: "scale(0.95)", transformOrigin: "0 0" }}>
            <GoogleReCaptchaCheckbox
              ref={recaptchaRef}
              onChange={(capchaToken: any) => handleRecaptcha(capchaToken)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary flex justify-center"
            // disabled={true}
            disabled={!capchaToken || loading || formik.isSubmitting}
            // onClick={handleSubmit}
            onClick={recaptchaRef.reset}
          >
            {loading ? 'Please wait...' : 'Sign In'}
          </button>

        </form>
      </div>
    </GoogleReCaptchaProvider>
  );
};

export { Login };
