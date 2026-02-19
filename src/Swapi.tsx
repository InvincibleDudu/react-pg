import { Button, Input, Table } from 'antd'
import { useEffect, useState } from 'react'
import axios from 'axios'

export default function App() {
   const [filterInput, setFilterInput] = useState('')
   const [loading, setLoading] = useState(false)

   type TableDataType = {
      title: string
      episode_id: number
   }

   const [tableData, setTableData] = useState<TableDataType[]>([])


   type Film = Array<{
      title: string
      episode_id: number
      opening_crawl: string
      director: string
      producer: string
      release_date: string
      characters: Array<string>
      planets: Array<string>
      starships: Array<string>
      vehicles: Array<string>
      species: Array<string>
      created: string
      edited: string
      url: string
   }>


   useEffect(() => {
      const controller = new AbortController()

      async function getFilms () {
         setLoading(true)
         try {
            const res = await axios.get<Film>('https://swapi.info/api/films', {
               signal: controller.signal,
            })
            console.log(res.data)
            setTableData(res.data.map(item => ({ title: item.title, episode_id: item.episode_id })))
         } catch (e) {
            if (axios.isCancel(e)) return
            console.error('error!!', e)
         } finally {
            setLoading(false)
         }
      }

      getFilms()

      return () => {
         controller.abort()
      }
   }, [])

   const columns = [
      {
         title: 'Title',
         dataIndex: 'title',
         key: 'title',
         render: (text: string) => <a>{text}</a>,
      },
      {
         title: 'E ID',
         dataIndex: 'episode_id',
         key: 'episode_id',
      }
     ]

   function filterTable () {
      // todo
      // front-end only filter: if need to click button to confirm think i need a new State var for that?
   }

   return (
      <div className="p-4">
         <div className="flex">
            <Input value={filterInput} onChange={e => setFilterInput(e.target.value)} className="w-110!" />
            <Button onClick={filterTable}>Filter</Button>
         </div>

         <Table<TableDataType> loading={loading} rowKey="episode_id" columns={columns} dataSource={tableData}></Table>
      </div>
   )
}
