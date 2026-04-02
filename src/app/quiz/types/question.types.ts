export type Option = {
    id: string
    text: string
    value: string
}

export type Question = {
    id: number
    text: string  
    options: Option[]
}