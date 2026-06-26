import { createSlice } from '@reduxjs/toolkit';
import type { MenuItem } from '../data/menuItems';

interface UiState {
  searchOpen: boolean;
  menuModalOpen: boolean;
  selectedMenuItem: MenuItem | null;
  menuQty: number;
  galleryOpen: boolean;
  galleryIndex: number;
}

const initialState: UiState = {
  searchOpen: false,
  menuModalOpen: false,
  selectedMenuItem: null,
  menuQty: 1,
  galleryOpen: false,
  galleryIndex: 0,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openSearch(state) { state.searchOpen = true; },
    closeSearch(state) { state.searchOpen = false; },
    openMenuModal(state, action) {
      state.menuModalOpen = true;
      state.selectedMenuItem = action.payload;
      state.menuQty = 1;
    },
    closeMenuModal(state) {
      state.menuModalOpen = false;
      state.selectedMenuItem = null;
      state.menuQty = 1;
    },
    setMenuQty(state, action) { state.menuQty = Math.max(1, action.payload); },
    incrementQty(state) { state.menuQty += 1; },
    decrementQty(state) { if (state.menuQty > 1) state.menuQty -= 1; },
    openGallery(state, action) { state.galleryOpen = true; state.galleryIndex = action.payload; },
    closeGallery(state) { state.galleryOpen = false; },
    setGalleryIndex(state, action) { state.galleryIndex = action.payload; },
  },
});

export const {
  openSearch, closeSearch,
  openMenuModal, closeMenuModal, setMenuQty, incrementQty, decrementQty,
  openGallery, closeGallery, setGalleryIndex,
} = uiSlice.actions;

export default uiSlice.reducer;
