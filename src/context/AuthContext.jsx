 






// import { createContext, useContext,  useState } from "react";
// import api from "../api";
 
// import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
// import { auth } from "../firebase/firebase.init"; // আপনার ফায়ারবেস কনফিগ ফাইলের পাথ

// const AuthContext = createContext(null);

// export const AuthProvider = ({ children }) => {
//   // const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const [user, setUser] = useState(() => {
//     const saved = localStorage.getItem("user");
//     return saved ? JSON.parse(saved) : null;
//   })

//   // ... আগের নরমাল login এবং logout ফাংশন এখানে যেভাবে ছিল থাকবে ...

//   // 🌟 [এই নতুন ফাংশনটি আপনার Context-এ যোগ করুন]
//   const loginWithGoogle = async () => {
//     setLoading(true);
//     const googleProvider = new GoogleAuthProvider();

//     try {
//       // ১. গুগলের পপআপ ওপেন হবে
//       const result = await signInWithPopup(auth, googleProvider);
//       const firebaseUser = result.user;

//       // ২. গুগলের ডাটা ব্যাকএন্ডে পাঠানো হবে (যে রুটটি আমরা আগে বানিয়েছিলাম)
//       const res = await api.post("/google-login", {
//         email: firebaseUser.email,
//         name: firebaseUser.displayName,
//         role: "student" // ডিফল্ট রোল
//       });

//       if (res.data.success) {
//         // ৩. ব্যাকএন্ড থেকে আসা JWT টোকেন LocalStorage-এ সেভ হবে
//         localStorage.setItem("token", res.data.token);

//         // const userWithPhoto 
//         const userWithPhoto = {
//           ...res.data.user, 
//           photoURL: firebaseUser.photoURL  // Photo of google
//         };

//         localStorage.setItem("user", JSON.stringify(userWithPhoto));
//         setUser(userWithPhoto);
         

//         localStorage.setItem("user", JSON.stringify(res.data.user));
//         setUser(res.data.user); // গ্লোবাল স্টেটে ইউজার সেভ হলো
//         return {...res.data, user: userWithPhoto}
//       }
//     } catch (error) {
//       console.error("Google Login Failed:", error);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🌟 authInfo-র ভেতর নতুন ফাংশনটি পাস করে দিন যাতে অন্য ফাইলে পাওয়া যায়
//   const authInfo = { user, loading, loginWithGoogle };

//   return (
//     <AuthContext.Provider value={authInfo}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // Note: to preserve Fast Refresh behavior keep this file exporting only components.
// // If you need the hook elsewhere, move this helper to a separate file (e.g. useAuth.js).
// const _useAuth = () => useContext(AuthContext);

// export { _useAuth as useAuth };

























import { createContext, useContext, useState } from "react";
import api from "../api";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../firebase/firebase.init";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);

    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("user");
        return saved ? JSON.parse(saved) : null;
    });

    // Google login
    const loginWithGoogle = async () => {
        setLoading(true);
        const googleProvider = new GoogleAuthProvider();

        try {
            const result = await signInWithPopup(auth, googleProvider);
            const firebaseUser = result.user;

            const res = await api.post("/google-login", {
                email: firebaseUser.email,
                name: firebaseUser.displayName,
                role: "teacher"
            });

            if (res.data.success) {
                localStorage.setItem("token", res.data.token);

                // ✅ photoURL সহ save করো
                const userWithPhoto = {
                    ...res.data.user,
                    photoURL: firebaseUser.photoURL
                };

                localStorage.setItem("user", JSON.stringify(userWithPhoto));
                setUser(userWithPhoto);

                return { ...res.data, user: userWithPhoto };
            }
        } catch (error) {
            console.error("Google Login Failed:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    // Logout
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    // ✅ setUser export করা হলো
    const authInfo = { user, setUser, loading, loginWithGoogle, logout };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);