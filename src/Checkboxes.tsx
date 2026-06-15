import { type ChangeEvent, useEffect, useRef, useState } from 'react'

type CheckboxData = {
   id: number
   name: string
   checked: boolean | 'indeterminate'
   children?: CheckboxData[]
}

export default function Checkboxes({ defaultCheckboxData }: { defaultCheckboxData: CheckboxData[] }) {
   const [checkboxData, setCheckboxData] = useState<CheckboxData[]>(defaultCheckboxData)

   function changeInput(e: ChangeEvent<HTMLInputElement>, item: CheckboxData) {
      const checked = e.target.checked

      setCheckboxData(prev =>
         updateById(prev, item.id, checked)
      )
   }

   // 🔥 recursive update
   function updateById(nodes: CheckboxData[], id: number, checked: boolean): CheckboxData[] {
      return nodes.map(node => {
         // if this is the node
         if (node.id === id) {
            return {
               ...node,
               checked,
               children: node.children
                  ? updateAllChildren(node.children, checked)
                  : undefined,
            }
         }

         // otherwise search in children
         if (node.children) {
            const updatedChildren = updateById(node.children, id, checked)

            return {
               ...node,
               children: updatedChildren,
               checked: deriveParentState(updatedChildren),
            }
         }

         return node
      })
   }

   function updateAllChildren(children: CheckboxData[], checked: boolean): CheckboxData[] {
      return children.map(child => ({
         ...child,
         checked,
         children: child.children
            ? updateAllChildren(child.children, checked)
            : undefined,
      }))
   }

   function deriveParentState(children: CheckboxData[]): boolean | 'indeterminate' {
      const allChecked = children.every(
         c => c.checked === true
      )
      const noneChecked = children.every(
         c => c.checked === false
      )

      if (allChecked) return true
      if (noneChecked) return false
      return 'indeterminate'
   }

   // 🔥 render recursion only (no nested state)
   function renderTree(nodes: CheckboxData[]) {
      return nodes.map(item => (
         <div key={item.id}>
            <Checkbox checkboxData={item} changeInput={changeInput} />

            {item.children && (
               <div className="pl-3">
                  {renderTree(item.children)}
               </div>
            )}
         </div>
      ))
   }

   return <>{renderTree(checkboxData)}</>
}

function Checkbox({ checkboxData, changeInput }: {
   checkboxData: CheckboxData
   changeInput: (e: ChangeEvent<HTMLInputElement>, checkboxData: CheckboxData) => void
}) {
   const inputRef = useRef<HTMLInputElement>(null)

   useEffect(() => {
      if (inputRef.current) inputRef.current.indeterminate = checkboxData.checked === 'indeterminate'
   }, [checkboxData.checked])

   return (
      <div>
         <input
            type="checkbox"
            ref={inputRef}
            checked={checkboxData.checked === true}
            onChange={e => changeInput(e, checkboxData)}
            id={'box' + checkboxData.id}
         />
         <label htmlFor={'box' + checkboxData.id}>{checkboxData.name}</label>
      </div>
   )
}
