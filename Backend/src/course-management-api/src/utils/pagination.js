function paginate(array, page_size, page_number) {
    // Calculate the start and end indices for slicing the array
    const start = (page_number - 1) * page_size;
    const end = start + page_size;

    // Return the sliced array for the current page
    return array.slice(start, end);
}

module.exports = {
    paginate
};