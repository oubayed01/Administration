function formatDate(dateString: any) {

    if (dateString === undefined) {
        return "01/01/2999"
    } else {

        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is zero-based
        const year = date.getFullYear();

        return `${day}/${month}/${year}`;
    }
}

export default formatDate;