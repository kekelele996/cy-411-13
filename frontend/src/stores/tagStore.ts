import { create } from 'zustand';
import { createTag, deleteTag, fetchTags, TagPayload, updateTag } from '../api/tag';
import { Tag } from '../types/entities';

interface TagStore {
  tags: Tag[];
  loading: boolean;
  load: () => Promise<void>;
  add: (payload: TagPayload) => Promise<void>;
  update: (id: number, payload: Partial<TagPayload>) => Promise<void>;
  remove: (id: number) => Promise<void>;
}

export const useTagStore = create<TagStore>((set, get) => ({
  tags: [],
  loading: false,
  async load() {
    set({ loading: true });
    const tags = await fetchTags();
    set({ tags, loading: false });
  },
  async add(payload) {
    const { tag } = await createTag(payload);
    set({ tags: [...get().tags, tag] });
  },
  async update(id, payload) {
    const { tag } = await updateTag(id, payload);
    set({ tags: get().tags.map((t) => (t.id === id ? tag : t)) });
  },
  async remove(id) {
    await deleteTag(id);
    set({ tags: get().tags.filter((t) => t.id !== id) });
  }
}));
