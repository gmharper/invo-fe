import { 
    useDomStore, useUIStore, useUserStore, 
    useInventoriesStore, useItemStore,
    useNodesStore, useLinksStore
} from '.';

async function resetAll() {
  useDomStore.getState().reset();
  useUIStore.getState().reset();
  useUserStore.getState().reset();
  useInventoriesStore.getState().reset();
  useItemsStore.getState().reset();
  useNodesStore.getState().reset();
  useLinksStore.getState().reset();
  localStorage.clear();

  indexedDB.deleteDatabase("invo");

  window.location.reload();
};

resetAll()