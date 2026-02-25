import { CreateEventRequest, EventEntity, UpdateEventRequest } from "../models/eventModel";
import {
    createDocument,
    deleteDocument,
    getDocumentById,
    getDocuments,
    updateDocument,
} from "./firestoreRepository";

const COLLECTION_NAME = "events";

const mapSnapshotToEvent = (id: string, data: FirebaseFirestore.DocumentData): EventEntity => {
    return {
        id,
        name: data.name,
        date: (data.date as Date | string).toString(),
        capacity: data.capacity,
        registrationCount: data.registrationCount,
        status: data.status,
        category: data.category,
        createdAt: data.createdAt?.toISOString?.() ?? data.createdAt,
        updatedAt: data.updatedAt?.toISOString?.() ?? data.updatedAt,
    };
};

export const eventRepository = {
    async create(payload: CreateEventRequest): Promise<EventEntity> {
        const now = new Date().toISOString();

        const dataToStore = {
            ...payload,
            registrationCount: payload.registrationCount ?? 0,
            createdAt: now,
            updatedAt: now,
        };

        const id = await createDocument<CreateEventRequest & { createdAt: string; updatedAt: string }>(
            COLLECTION_NAME,
            dataToStore
        );

        return {
            id,
            name: dataToStore.name,
            date: new Date(dataToStore.date).toISOString(),
            capacity: dataToStore.capacity,
            registrationCount: dataToStore.registrationCount,
            status: dataToStore.status,
            category: dataToStore.category,
            createdAt: dataToStore.createdAt,
            updatedAt: dataToStore.updatedAt,
        };
    },

    async getAll(): Promise<EventEntity[]> {
        const snapshot = await getDocuments(COLLECTION_NAME);
        return snapshot.docs.map((doc) => mapSnapshotToEvent(doc.id, doc.data()));
    },

    async getById(id: string): Promise<EventEntity | undefined> {
        const doc = await getDocumentById(COLLECTION_NAME, id);
        if (!doc || !doc.exists) {
            return undefined;
        }
        return mapSnapshotToEvent(doc.id, doc.data() || {});
    },

    async updateById(id: string, payload: UpdateEventRequest): Promise<EventEntity | undefined> {
        const existing = await getDocumentById(COLLECTION_NAME, id);
        if (!existing || !existing.exists) {
            return undefined;
        }

        const now = new Date().toISOString();
        const existingData = existing.data() || {};
        const updatedData = {
            ...existingData,
            ...payload,
            updatedAt: now,
        };

        await updateDocument<UpdateEventRequest>(COLLECTION_NAME, id, {
            ...payload,
            updatedAt: now,
        } as any);

        return mapSnapshotToEvent(id, updatedData);
    },

    async deleteById(id: string): Promise<EventEntity | undefined> {
        const existing = await getDocumentById(COLLECTION_NAME, id);
        if (!existing || !existing.exists) {
            return undefined;
        }

        const existingData = existing.data() || {};
        await deleteDocument(COLLECTION_NAME, id);
        return mapSnapshotToEvent(id, existingData);
    },
};