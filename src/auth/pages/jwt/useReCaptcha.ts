// const RECAPTCHA_KEY = `6Le7wb4qAAAAALEp3IUIhmHoRqJ6YaxCVUn1KUnq`;
// const RECAPTCHA_TOKEN = `6Le7wb4qAAAAAEYl8F0ODLzzP_C_GQE8cX_I29tm`;

// import { useEffect, useState } from 'react'

// const win:any = window;
// const showBadge = () => {
//   if (!win.grecaptcha) return
//   win.grecaptcha.ready(() => {
//     const badge = document.getElementsByClassName('grecaptcha-badge')[0] as HTMLElement
//     if (!badge) return
//     badge.style.display = 'block'
//     badge.style.zIndex = '1'
//   })
// }

// const hideBadge = () => {
//   if (!win.grecaptcha) return
//   win.grecaptcha.ready(() => {
//     const badge = document.getElementsByClassName('grecaptcha-badge')[0] as HTMLElement
//     if (!badge) return
//     badge.style.display = 'none'
//   })
// }

// const useReCaptcha = (): { reCaptchaLoaded: boolean; generateReCaptchaToken: (action: string) => Promise<string> } => {
//   const [reCaptchaLoaded, setReCaptchaLoaded] = useState(false)

//   // Load ReCaptcha script
//   useEffect(() => {
//     if (typeof win === 'undefined' || reCaptchaLoaded) return
//     if (win.grecaptcha) {
//       showBadge()
//       setReCaptchaLoaded(true)
//       return
//     }
//     const script = document.createElement('script')
//     script.async = true
//     script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_KEY}`
//     script.addEventListener('load', () => {
//       setReCaptchaLoaded(true)
//       showBadge()
//     })
//     document.body.appendChild(script)
//   }, [reCaptchaLoaded])

//   // Hide badge when unmount
//   useEffect(() => hideBadge, [])

//   // Get token
//   const generateReCaptchaToken = (action: string): Promise<string> => {
//     return new Promise((resolve, reject) => {

//       if (!reCaptchaLoaded) return reject(new Error('ReCaptcha not loaded'))
//       if (typeof win === 'undefined' || !win.grecaptcha) {
//         setReCaptchaLoaded(false)
//         return reject(new Error('ReCaptcha not loaded'))
//       }
//       win.grecaptcha.ready(() => {
//         win.grecaptcha.execute(RECAPTCHA_KEY, { action }).then((token: string) => {
//           console.log(token, "token---->")
//           localStorage.setItem(RECAPTCHA_TOKEN, token)
//           resolve(token)
//         })
//       })
//     })
//   }

//   return { reCaptchaLoaded, generateReCaptchaToken }
// }

// export default useReCaptcha