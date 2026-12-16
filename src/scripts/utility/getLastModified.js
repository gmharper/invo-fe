function getLastModified(history) {
    if (history.length === 0) return ''
    if (!Array.isArray(history)) return ''

    const lastIndex = history.length - 1

    if (!history[lastIndex] || !history[lastIndex].hasOwnProperty('date') || !typeof(history.date)==='number') return ''

    let modifiedString = new Date(history[lastIndex].date).toLocaleDateString()
    let authorString = history[lastIndex].hasOwnProperty('modifier') ? ' by ' +history[lastIndex].modifier : ''
    
    return 'Last modified at ' +modifiedString +authorString;
}

export default getLastModified;