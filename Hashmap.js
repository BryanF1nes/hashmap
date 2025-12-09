export class HashMap {
    constructor() {
        this.loadfactor = 0.75;
        this.capacity = 16;
        this.size = 0;
        this.buckets = new Array(this.capacity).fill(null).map(() => []);
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
            hashCode = hashCode % this.capacity;
        }

        return hashCode;
    };

    set(key, value) {
        if (typeof key !== "string") {
            throw new Error("Key must be of type string");
        }

        let index = this.hash(key);
        let bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                bucket[i][1] = value;
                return;
            }
        }

        bucket.push([key, value]);
        this.size++;

        if (this.size / this.capacity > this.loadfactor) {
            this._grow();
        }
    }

    get(key) {
        let index = this.hash(key);
        let bucket = this.buckets[index];

        for (let [entry, value] of bucket) {
            if (entry === key) {
                return value;
            }
        }

        return null;
    }

    has(key) {
        let index = this.hash(key);
        let bucket = this.buckets[index];

        for (let [entry, value] of bucket) {
            if (entry === key) return true;
        }

        return false;
    }

    remove(key) {
        let index = this.hash(key);
        let bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {
            let [entry, value] = bucket[i];
            if (entry === key) {
                bucket.splice(i, 1);
                this.size--;
                return true;
            }
        }

        return false;
    }

    length() {
        return this.size;
    }

    clear() {
        this.buckets = new Array(this.capacity).fill(null).map(() => []);
        this.size = 0;
    }

    keys() {
        let result = [];

        for (let bucket of this.buckets) {
            for (let [key, value] of bucket) {
                result.push(key);
            }
        }

        return result;
    }

    values() {
        let result = [];

        for (let bucket of this.buckets) {
            for (let [key, value] of bucket) {
                result.push(value);
            }
        }

        return result;
    }

    entries() {
        let result = [];

        for (let bucket of this.buckets) {
            for (let [key, value] of bucket) {
                result.push([key, value]);
            }
        }

        return result;
    }

    _grow() {
        let oldBuckets = this.buckets;

        this.capacity = this.capacity * 2;

        this.buckets = new Array(this.capacity).fill(null).map(() => []);
        this.size = 0;

        for (let bucket of oldBuckets) {
            for (let [key, value] of bucket) {
                this.set(key, value);
            }
        }

    }

}
