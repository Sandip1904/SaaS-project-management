import { db } from './config';
import { 
  collection, doc, setDoc, getDoc, getDocs, query, where,
  addDoc, updateDoc, deleteDoc, Timestamp, orderBy, limit
} from 'firebase/firestore';

// Workspaces
export const createWorkspace = async (data) => {
  const docRef = await addDoc(collection(db, 'workspaces'), {
    ...data,
    createdAt: Timestamp.now()
  });
  return docRef.id;
};

export const getUserWorkspaces = async (userId) => {
  const q = query(collection(db, 'workspaces'), where('memberIds', 'array-contains', userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Projects
export const createProject = async (data) => {
  const docRef = await addDoc(collection(db, 'projects'), {
    ...data,
    createdAt: Timestamp.now()
  });
  return docRef.id;
};

export const getWorkspaceProjects = async (workspaceId) => {
  const q = query(collection(db, 'projects'), where('workspaceId', '==', workspaceId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Board Columns
export const getBoardColumns = async (projectId) => {
  const q = query(collection(db, `projects/${projectId}/columns`), orderBy('createdAt'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const createBoardColumn = async (projectId, data) => {
  const docRef = await addDoc(collection(db, `projects/${projectId}/columns`), {
    title: data.title,
    taskIds: [],
    createdAt: Timestamp.now()
  });
  return docRef.id;
};

export const updateColumnTasks = async (projectId, columnId, taskIds) => {
  await updateDoc(doc(db, `projects/${projectId}/columns`, columnId), { taskIds });
};

// Tasks
export const getColumnTasks = async (projectId, columnId) => {
  const q = query(collection(db, `projects/${projectId}/columns/${columnId}/tasks`), orderBy('createdAt'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, columnId, ...doc.data() }));
};

export const createTask = async (projectId, columnId, data) => {
  const docRef = await addDoc(collection(db, `projects/${projectId}/columns/${columnId}/tasks`), {
    ...data,
    createdAt: Timestamp.now()
  });
  return docRef.id;
};

export const updateTask = async (projectId, columnId, taskId, data) => {
  await updateDoc(doc(db, `projects/${projectId}/columns/${columnId}/tasks`, taskId), data);
};

export const deleteTask = async (projectId, columnId, taskId) => {
  await deleteDoc(doc(db, `projects/${projectId}/columns/${columnId}/tasks`, taskId));
};

// Notifications
export const sendNotification = async (userId, message, taskId) => {
  await addDoc(collection(db, 'notifications'), {
    userId,
    message,
    read: false,
    createdAt: Timestamp.now(),
    taskId: taskId || null
  });
};

export const getUserNotifications = async (userId) => {
  const q = query(collection(db, 'notifications'), where('userId', '==', userId), orderBy('createdAt', 'desc'), limit(20));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};