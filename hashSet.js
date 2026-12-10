import { LinkedList } from "./linkedList.js";

function HashSet() {
    const loadFactor = 0.75;
    let bucket = Array.from({ length: 16 }, () => LinkedList());

    function hash(key) {
        let hashCode = 0;
        const primeNumber = 31;

        for(let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }

        return hashCode;
    }

    function set(key) {
        if(has(key))
            return;

        const hashCode = hash(key);
        const index = hashCode % bucket.length;
        bucket[index].append(key, null);
        resize();
    }

    function remove(key) {
        if(!has(key))
            return undefined

        const hashCode = hash(key);
        const index = hashCode % bucket.length;

        return bucket[index].remove(key);
    }

    function has(key) {
        const hashCode = hash(key);
        const index = hashCode % bucket.length;
        const node = bucket[index].search(key);

        if(node)
            return true;

        return false;
    }

    function length() {
        return bucket.reduce((total, eachBucket) => {
            return total + eachBucket.getCount()
        }, 0)
    }

    function clear() {
        bucket = Array.from({ length: 16 }, () => LinkedList());
    }

    function keys() {
        let keyArr = [];

        bucket.forEach(eachBucket => keyArr.push(...eachBucket.getKeys()));

        return keyArr;
    }

    function entries() {
        bucket.forEach((eachBucket, index) => console.log(`${index} - ${eachBucket.toString()}`));
    }

    function resize() {
        let loadLevel = length() / bucket.length;

        if(loadLevel > loadFactor) {
            let tmpBucket = [...bucket];
            bucket = Array.from({ length: bucket.length * 2}, () => LinkedList());

            tmpBucket.forEach(eachTmpBucket => {
                let tmpIterator = eachTmpBucket.getHead();
                while(tmpIterator !== null) {
                    set(tmpIterator.key);
                    tmpIterator = tmpIterator.nextNode;
                }
            })
        }
    }

    return {
        set,
        remove,
        length,
        clear,
        keys,
        entries,
        resize,
    }
}