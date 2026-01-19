export function numberTrimmer(number: string) {
    if (number === undefined) {
        return 0;
    }
    if (number === "0") {
        return number;
    }
    number += "";
    number = number.replace(",", "");
    number = number.replace(",", "");
    number = number.replace(",", "");
    number = number.replace(",", "");
    number = number.replace(",", "");
    number = number.replace(",", "");
    var x = number.split(".");
    var y = x[0];
    var z = x.length > 1 ? "." + x[1] : "";
    var regex = /(\d+)(\d{3})/;
    while (regex.test(y)) y = y.replace(regex, "$1" + "," + "$2");
    var price = y + z;

    return price;
}
