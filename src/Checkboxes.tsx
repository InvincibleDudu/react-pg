import { type ChangeEvent, useEffect, useRef, useState } from 'react'

type CheckboxData = {
   id: number;
   name: string;
   checked: boolean | 'indeterminate';
   children?: CheckboxData[];
}

export default function Checkboxes ({ defaultCheckboxData } : {defaultCheckboxData: CheckboxData[]}) {
   const [checkboxData, setCheckboxData] = useState<CheckboxData[]>(defaultCheckboxData)

   function changeInput (e: ChangeEvent<HTMLInputElement>, checkboxData: CheckboxData) {
      console.log('changeInput', e, checkboxData)
      // updateChildById ?
      updateChildById(checkboxData.id, !e.target.checked)
   }

   function updateChildById (id: number, checked: boolean | 'indeterminate', currentCheckboxData = checkboxData) {
      // do i need to search through all the child using id?
      // console.log('child: ', getChildById(id))

      for (const item of currentCheckboxData) {
         if (item.id === id) {
            // item.checked = checked
            // setCheckboxData()
         }
         if (item.children) updateChildById(id, checked, item.children)
      }
      // function getChildById (id: number, currentCheckboxData = checkboxData) {
      //    for (const item of currentCheckboxData) {
      //       if (item.id === id) return item
      //       if (item.children) getChildById(id, item.children)
      //    }
      // }

   }

   return (
      <div className="px-1">
         {checkboxData?.map((item) =>
            (
               <div key={item.id}>
                  <Checkbox checkboxData={item} changeInput={changeInput} />
                  {
                     item.children &&
                     (<div className="pl-5">
                           <Checkboxes defaultCheckboxData={item.children} />
                        </div>
                     )
                  }
               </div>
            ),
         )}
      </div>
   )
}

function Checkbox ({ checkboxData, changeInput }: { checkboxData: CheckboxData, changeInput: (e: ChangeEvent<HTMLInputElement>, checkboxData: CheckboxData) => void }) {
   const inputRef = useRef<HTMLInputElement>(null)

   useEffect(() => {
      if (inputRef.current) inputRef.current.indeterminate = checkboxData.checked === 'indeterminate';
   }, [checkboxData.checked])

   return (
      <div>
         <input type="checkbox" ref={inputRef} checked={checkboxData.checked === true} onChange={e => changeInput(e, checkboxData)} key={checkboxData.id.toString()} id={'box' + checkboxData.id.toString()} />
         <label htmlFor={'box' + checkboxData.id.toString()} className="pl-1">{checkboxData.name}</label>
      </div>
   )
}
