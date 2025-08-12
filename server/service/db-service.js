const _ = require("lodash");

const getCurrantTime = () => new Date().toISOString();

class DB {
  constructor(data) {
    if (!Array.isArray(data)) {
      throw new Error("DB- Class", "Data must be array");
    }
    this.data = data;
  }

  runQuery(item, obj) {
    return Object.entries(obj).every(([key, value]) => {
      return item[key] === value;
    });
  }

  queryValidation(query) {
    if (typeof query !== "object" || query === null || Array.isArray(query)) {
      throw new Error("Provide the query object");
    }
  }

  create(data) {
    if (_.isEmpty(data) || !_.isPlainObject(data)) {
      throw new Error("Provide the object as data");
    }

    const record = {
      ...data,
      id: crypto.randomUUID(),
      updatedAt: getCurrantTime(),
      createdAt: getCurrantTime(),
    };
    this.data.push(record);
    return record;
  }

  find(query, options = {}) {
    let result;
    if (_.isEmpty(query)) {
      result = [...this.data];
    } else {
      this.queryValidation(query);
      result = this.data.filter((item) => {
        return this.runQuery(item, query);
      });
    }

    if (options.sort === 1 || options.sort === -1) {
      console.log("is short");
      result.sort(
        (a, b) => (new Date(a.createdAt) - new Date(b.createdAt)) * options.sort
      );
    }

    return result;
  }

  findOne(query) {
    this.queryValidation(query);
    return this.data.find((item) => {
      return this.runQuery(item, query);
    });
  }

  update(query, update) {
    let updatedRecord = null;
    for (let index in this.data) {
      const found = this.runQuery(this.data[index], query);
      if (found) {
        updatedRecord = {
          ...this.data[index],
          ...update,
          updatedAt: getCurrantTime(),
        };
        this.data[index] = updatedRecord;
      }
    }
    console.error("DD", this.data);
    return structuredClone(updatedRecord);
  }

  delete(query) {
    for (let index in this.data) {
      const found = this.runQuery(this.data[index] ?? {}, query);
      if (found) {
        this.data.splice(index, 1);
        return true;
      }
    }
    return false;
  }
}

module.exports = DB;
