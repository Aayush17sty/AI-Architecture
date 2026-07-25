interface AuthState {
    isSignedIn: boolean,
    userName: string,
    userId: string,
}

type AuthContext = {
    isSignedIn: boolean,
    userName: string,
    userId: string,
    refreshAuth: () => Promise<Boolean>;
    signIn: () => Promise<Boolean>;
    signOut: () => Promise<Boolean>;
}