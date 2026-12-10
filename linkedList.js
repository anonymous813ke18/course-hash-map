import { Node } from "./node.js";

function LinkedList () {
    let listHead = null, listTail = null;

    function append (key, value) {
        if (listHead == null) {
            listHead = Node(key, value);
            listTail = listHead;
            return;
        }
        listTail.nextNode = Node(key, value);
        listTail = listTail.nextNode;
    }

    function remove (key) {
        if (listHead == null)
            throw new RangeError('Empty list found!');

        if (listHead.key == key) {
            listHead = listHead.nextNode;
            return true;
        }

        let tmpIterator = listHead.nextNode, tmpValue = listHead;

        while(tmpIterator !== null) {
            if (tmpIterator.key = key){
                tmpValue.nextNode = tmpIterator.nextNode;
                return true;
            }
            tmpIterator = tmpIterator.nextNode;
            tmpValue = tmpValue.nextNode;
        }

        return false;
    }

    function search(key) {
        if (listHead == null || listHead.key == key)
            return listHead;

        let tmpIterator = listHead.nextNode;

        while(tmpIterator !== null) {
            if (tmpIterator.key = key){
                return tmpIterator;
            }
            tmpIterator = tmpIterator.nextNode;
        }
        return null;
    }

    function getCount() {
        if(listHead == null)
            return 0;
        
        let counter = 0, tmp = listHead;
        while(tmp !== null) {
            counter++;
            tmp = tmp.nextNode;
        }

        return counter;
    }

    function toString() {
        if(listHead == null) 
            return "";

        let tmp = listHead, listStr = "";
        while(tmp !== null) {
            listStr += `(${tmp.key}:${tmp.value}) -> `;
            tmp = tmp.nextNode;
        }
        listStr += "null";
        return listStr;
    }

    function getKeys() {
        if (listHead == null) return []

        let tmp = listHead, keyArr = [];

        while (tmp !== null) {
            keyArr.push(tmp.key);
            tmp = tmp.nextNode;
        }

        return keyArr;
    }

    function getValues() {
        if (listHead == null) return []

        let tmp = listHead, valueArr = [];

        while (tmp !== null) {
            valueArr.push(tmp.value);
            tmp = tmp.nextNode;
        }

        return valueArr;
    }

    function getHead() {
        return listHead;
    }

    return {
        append,
        remove,
        search,
        getCount,
        toString,
        getKeys,
        getValues,
        getHead,
    }
}

export { LinkedList }