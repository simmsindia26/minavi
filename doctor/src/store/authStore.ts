import { create } from "zustand";


interface AuthState {

    user: any;

    token: string | null;

    login: (
        user: any,
        token: string
    ) => void;

    logout: () => void;

}


/* =========================================================
   ADMIN / STAFF AUTH STORE
========================================================= */

const useAuthStore = create<AuthState>((set) => ({

    user:
        JSON.parse(
            localStorage.getItem(
                "user"
            ) || "null"
        ),

    token:
        localStorage.getItem(
            "token"
        ),


    /* =====================================================
       LOGIN
    ===================================================== */

    login: (
        user,
        token
    ) => {

        localStorage.setItem(

            "user",

            JSON.stringify(
                user
            )

        );


        localStorage.setItem(

            "token",

            token

        );


        set({

            user,

            token

        });

    },


    /* =====================================================
       LOGOUT
    ===================================================== */

    logout: () => {

        localStorage.removeItem(
            "user"
        );

        localStorage.removeItem(
            "token"
        );


        set({

            user: null,

            token: null

        });

    }

}));


export default useAuthStore;