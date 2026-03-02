const idb = require("@isomorphic-git/idb-keyval");

module.exports = class IdbBackend {
  constructor(dbname, storename) {
    this._database = dbname;
    this._storename = storename;
    this._store = new idb.Store(this._database, this._storename);
  }
  saveSuperblock(superblock) {
    return idb.set("!root", superblock, this._store);
  }
  loadSuperblock() {
    return idb.get("!root", this._store);
  }
  readFile(inode) {
    return idb.get(inode, this._store)
  }
  writeFile(inode, data) {
    return idb.set(inode, data, this._store)
  }
  writeFileSuperblock(inode, data, superblock) {
    return this._store._withIDBStore('readwrite', store => {
      store.put(data, inode)
      store.put(superblock, "!root")
    })
  }
  unlinkSuperblock(inode, superblock) {
    return this._store._withIDBStore('readwrite', store => {
      store.delete(inode)
      store.put(superblock, "!root")
    })
  }
  unlink(inode) {
    return idb.del(inode, this._store)
  }
  wipe() {
    return idb.clear(this._store)
  }
  close() {
    return idb.close(this._store)
  }
}
