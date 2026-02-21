const formatDate = (inputDate) => {

    if (inputDate === undefined) {
        return "2999-01-01"
    } else {

    const date = new Date(inputDate);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
    }
};

export default formatDate;