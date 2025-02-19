import { memo, type MouseEvent, useCallback, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { KeenIcon } from '@/components';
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

const MemoizedReCAPTCHA = memo(({ recaptchaRef, handleRecaptcha }:any) => {
  return <GoogleReCaptchaProvider
  type="v2-checkbox"
  siteKey="6Le7wb4qAAAAALEp3IUIhmHoRqJ6YaxCVUn1KUnq"
>

  <div className="captcha" style={{ transform: "scale(0.95)", transformOrigin: "0 0" }}>
    <GoogleReCaptchaCheckbox
      ref={recaptchaRef}
      onChange={(token) => handleRecaptcha(token)}
    />
  </div>
</GoogleReCaptchaProvider>;
});

const Login = () => {
  let recaptchaRef: any = useRef();
  const [capchaToken, setCapchaToken] = useState("");

  const [loading, setLoading] = useState(false);
  const { login } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();
  // const from = location.state?.from?.pathname || '/';
  const from = '/auth/2fa';
  const [showPassword, setShowPassword] = useState(false);
  const { currentLayout } = useLayout();

  const handleRecaptcha = useCallback((capchaToken: string) => {
    setCapchaToken(capchaToken || '');
  }, []);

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
          <MemoizedReCAPTCHA  recaptchaRef={recaptchaRef} handleRecaptcha={handleRecaptcha} />

          <button
            type="submit"
            className="btn btn-primary flex justify-center"
            disabled={!capchaToken || loading || formik.isSubmitting}
          >
            {loading ? 'Please wait...' : 'Sign In'}
          </button>

        </form>
      </div>
   
  );
};

export { Login };
