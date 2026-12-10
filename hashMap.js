import { LinkedList } from "./linkedList.js"

function HashMap() {
    let bucket = Array.from({ length: 16 }, () => LinkedList());
    const loadFactor = 0.75;

    function hash (key) {
        let hashCode = 0;
        const primeNumber = 31;

        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }

        return hashCode;
    }

    function set (key, value) {
        const hashCode = hash(key);
        const index = hashCode % bucket.length;
        const node = bucket[index].search(key);

        if(node){
            node.value = value;
            return;
        }
        bucket[index].append(key, value);
        resize();
    }

    function get(key) {
        const hashCode = hash(key);
        const index = hashCode % bucket.length;
        const node = bucket[index].search(key);

        if(node) 
            return node.value;

        return undefined;
    }

    function has(key) {
        const hashCode = hash(key);
        const index = hashCode % bucket.length;
        const node = bucket[index].search(key);

        if(node) 
            return true;

        return false;
    }

    function remove(key) {
        if(!has(key))
            return undefined;

        const hashCode = hash(key);
        const index = hashCode % bucket.length;

        return bucket[index].remove(key);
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

    function values() {
        let valueArr = [];

        bucket.forEach(eachBucket => valueArr.push(...eachBucket.getValues()));

        return valueArr;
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
                    set(tmpIterator.key, tmpIterator.value);
                    tmpIterator = tmpIterator.nextNode;
                }
            })
        }
    }

    return {
        set,
        get,
        has,
        remove,
        length,
        clear,
        entries,
        keys,
        values,
    }
}

const test = HashMap();
test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')
test.set('moon', 'silver')
test.set('kite', 'maroon');
console.log(test.clear())
test.entries();
