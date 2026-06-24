import { Injectable } from "@angular/core";
import { initializeApp } from "firebase/app";
import { firebaseConfig } from './firebase.config';
import {
    Firestore, getFirestore,
    collection, getDocs,
    doc, getDoc,
    addDoc, updateDoc, deleteDoc
} from "firebase/firestore";
import { EventInterface } from "../interfaces";

@Injectable({
    providedIn: 'root'
})
export class EventsRepository {
    private readonly COLLECTION_NAME = 'events';
    private readonly db: Firestore;

    constructor() {
        const app = initializeApp(firebaseConfig);
        this.db = getFirestore(app);
    }

    async getAll(): Promise<EventInterface[]> {
        const ref = collection(this.db, this.COLLECTION_NAME);
        const snapshot = await getDocs(ref);
        return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as EventInterface));
    }

    async getById(id: string): Promise<EventInterface | null> {
        const ref = doc(this.db, this.COLLECTION_NAME, id);
        const snapshot = await getDoc(ref);
        if (!snapshot.exists()) return null;
        return { id: snapshot.id, ...snapshot.data() } as EventInterface;
    }

    async add(event: Omit<EventInterface, 'id'>): Promise<string> {
        const ref = collection(this.db, this.COLLECTION_NAME);
        const docRef = await addDoc(ref, event);
        return docRef.id;
    }

    async update(id: string, event: Partial<EventInterface>): Promise<void> {
        const ref = doc(this.db, this.COLLECTION_NAME, id);
        await updateDoc(ref, { ...event });
    }

    async delete(id: string): Promise<void> {
        const ref = doc(this.db, this.COLLECTION_NAME, id);
        await deleteDoc(ref);
    }
}
