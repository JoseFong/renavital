export function canBeDeleted(createdAt: string){
    const diff = ((new Date()).getTime() - (new Date(createdAt)).getTime()) / 1000
    if(diff>15) return false
    return true
}