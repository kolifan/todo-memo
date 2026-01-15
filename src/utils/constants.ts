export const deleteByIndex = (index: number) => {
    return (prev: string[]) => {
        const newTasks = [...prev];
        newTasks.splice(index, 1);
        return newTasks;
    };
};

export const ediByIndex = (index: number, text: string) => {
    return (prev: string[]) => {
        const newTasks = [...prev];
        newTasks[index] = text;
        return newTasks;
    };
};

export const addByIndex = (text: string) => (prev: string[]) => {
    return [...prev, text];
};