export function formatDate(d: string) {
    try {
        let months = [
            "Ene",
            "Feb",
            "Mar",
            "Abr",
            "May",
            "Jun",
            "Jul",
            "Ago",
            "Sep",
            "Oct",
            "Nov",
            "Dic"
        ]

        let parts = d.split("-")
        if (parts.length !== 3) return "-"
        return parts[2] + "/" + months[Number(parts[1]) - 1] + "/" + parts[0]
    } catch (e: any) {
        return "-"
    }
}

export function formatDateTimeToYYYYMMDD(d: Date) {
    return d.getFullYear() + "-" + (d.getMonth() + 1).toString().padStart(2, "0") + "-" + d.getDate().toString().padStart(2, "0")
}

export function getNowFongFormat(){
    const now = new Date()

    const dateStr = 
        now.getFullYear().toString() + "-" +
        (now.getMonth()+1).toString().padStart(2,"0") + "-" +
        now.getDate().toString().padStart(2,"0") + "T" +
        now.getHours().toString().padStart(2,"0") + ":" +
        now.getMinutes().toString().padStart(2,"0") + ":" + 
        now.getSeconds().toString().padStart(2,"0")

    return dateStr
}