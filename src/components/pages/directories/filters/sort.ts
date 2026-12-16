function sort(toSort:Array<[string, any]>, sort:string, sort_direction:string):Array<[string, any]> {
    if (!toSort || toSort.length < 1) return [];
    if (!sort || !sort_direction || !toSort[0] || !Object.keys(toSort[0][1]).includes(sort)) return toSort;

    const sorted = toSort.sort((a:[string, any], b:[string, any]) => {
            if (a[1][sort]===undefined || !b[1][sort]===undefined) return 0;

            switch (typeof a[1][sort]) {
                case "string":
                    if (sort_direction === 'ascending') { if (a[1][sort].toLowerCase() < b[1][sort].toLowerCase()) return -1 };
                    if (sort_direction === 'descending') { if (a[1][sort].toLowerCase() > b[1][sort].toLowerCase()) return -1 };
                    break;
                case "number":
                    if (sort_direction === 'ascending') { if (a[1][sort] < b[1][sort]) return -1 };
                    if (sort_direction === 'descending') { if (a[1][sort] > b[1][sort]) return -1 };
                    break;
                case "object":
                    if (Array.isArray(a[1][sort])) {
                        if (sort_direction === 'ascending') { if (a[1][sort][0] < b[1][sort][0]) return -1 };
                        if (sort_direction === 'descending') { if (a[1][sort][0] > b[1][sort][0]) return -1 };
                    }
                    break;
                default:
                    return 0;
            }

            return 0;
        });

    return sorted;
};

export default sort;