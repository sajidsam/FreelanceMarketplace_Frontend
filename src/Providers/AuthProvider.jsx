import { useEffect, useState } from "react";
import {
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    updateProfile
} from "firebase/auth";
import { auth } from "../config/firebase.config";
import { AuthContext } from "./AuthContext";

const googleProvider = new GoogleAuthProvider();

const createConfigError = () => {
    const err = new Error("Firebase is not configured in this environment.");
    err.code = "auth/missing-api-key";
    return err;
};

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(Boolean(auth));

    const createUser = (email, password) => {
        if (!auth) return Promise.reject(createConfigError());
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    };

    const signIn = (email, password) => {
        if (!auth) return Promise.reject(createConfigError());
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    };

    const googleSignIn = () => {
        if (!auth) return Promise.reject(createConfigError());
        setLoading(true);
        return signInWithPopup(auth, googleProvider);
    };

    const logOut = async () => {
        localStorage.removeItem("kajkori_user");
        window.dispatchEvent(new Event("auth-change"));
        if (!auth) {
            setUser(null);
            setLoading(false);
            return;
        }
        setLoading(true);
        try {
            await signOut(auth);
        } finally {
            setUser(null);
            setLoading(false);
        }
    };

    const updateUserProfile = (name, photo) => {
        if (!auth?.currentUser) return Promise.resolve();
        return updateProfile(auth.currentUser, {
            displayName: name,
            photoURL: photo
        });
    };

    useEffect(() => {
        if (!auth) return undefined;
        const unsubscribe = onAuthStateChanged(auth, currentUser => {
            setUser(currentUser);
            if (currentUser) {
                const synced = {
                    name: currentUser.displayName || currentUser.email?.split("@")[0] || "User",
                    displayName: currentUser.displayName || currentUser.email?.split("@")[0] || "User",
                    email: currentUser.email || "",
                    photoURL: currentUser.photoURL || "",
                };
                localStorage.setItem("kajkori_user", JSON.stringify(synced));
                window.dispatchEvent(new Event("auth-change"));
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const authInfo = {
        user,
        loading,
        createUser,
        signIn,
        googleSignIn,
        logOut,
        updateUserProfile
    };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
