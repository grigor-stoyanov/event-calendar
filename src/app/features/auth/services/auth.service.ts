import { inject, Service, signal, effect } from '@angular/core';
import { Auth, signOut, createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, updateProfile, User, UserCredential } from 'firebase/auth';
import { Firestore, getFirestore, setDoc, doc } from 'firebase/firestore';
import { firebaseApp } from '../../../core/db/firebase.config';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { USER_STORAGE_KEY } from '../../../shared/constants';

@Service()
export class AuthService {
    private readonly auth: Auth;
    private readonly db: Firestore;
    private readonly httpClient = inject(HttpClient);
    #userSignal = signal<User | null>(null);
    #isAdmin = signal<boolean>(false);
    isAdmin = this.#isAdmin.asReadonly();
    currentUser = this.#userSignal.asReadonly();

    constructor() {
        this.auth = getAuth(firebaseApp);
        this.db = getFirestore(firebaseApp);
        this.loadUserFromStorage()
        effect(() => {
            const user = this.#userSignal()
            if (user) {
                localStorage.setItem(USER_STORAGE_KEY,
                    JSON.stringify({ user: user, isadmin: this.#isAdmin() })
                )
            }
        })
    }
    loadUserFromStorage(){
        const json = localStorage.getItem(USER_STORAGE_KEY);
        if(json){
            const loadedUser:{user:User,isadmin:boolean} = JSON.parse(json);
            const {user, isadmin} = loadedUser;
            this.#userSignal.set(user)
            this.#isAdmin.set(isadmin)
        }
    }
    async register(email: string, password: string, username: string, role: string): Promise<UserCredential | void> {
        try {
            const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
            const { user } = userCredential;

            await updateProfile(user, { displayName: username });
            this.#userSignal.set(user);
            localStorage.setItem(USER_STORAGE_KEY,
                    JSON.stringify({ user: user, isadmin: this.#isAdmin() })
                )
            await firstValueFrom(
                this.httpClient.patch(`${environment.firebase.baseUrl}/users/${user.uid}`, {
                    fields: {
                        isAdmin: { booleanValue: role === 'Admin' }
                    }
                })
            )
            this.#isAdmin.set(role === 'Admin')
            return userCredential;
        } catch (error) {
            console.log(error)
        }
    }

    async login(email: string, password: string): Promise<UserCredential | void> {
        const userCredential = await signInWithEmailAndPassword(this.auth, email, password)
            .catch(error =>
                console.error(error)
            );
        if (userCredential) {
            const { user } = userCredential;
            this.#userSignal.set(userCredential.user);
            const doc = await firstValueFrom(
                this.httpClient.get<{ fields: { isAdmin: { booleanValue: boolean } } }>(
                    `${environment.firebase.baseUrl}/users/${user.uid}`
                )
            );
            this.#isAdmin.set(doc.fields.isAdmin.booleanValue);
        }
        return userCredential;
    }

    async logout() {
        await signOut(this.auth);
        this.#userSignal.set(null);
        this.#isAdmin.set(false);
        localStorage.removeItem(USER_STORAGE_KEY)
    }

}
