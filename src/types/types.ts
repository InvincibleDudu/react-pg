export type CheckboxData = {
   id: number;
   name: string;
   checked: boolean | 'indeterminate';
   children?: CheckboxData[];
}