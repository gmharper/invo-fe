function getPathName(url:any):Array<string>|null {
    if (!url || !url.pathname || !(typeof(url.pathname)==='string')) return null;

    const destination:Array<string> = url.pathname.split('/');
    if (destination.length===0) return null;

    return destination;
};

export default getPathName;