// import React from 'react'
// import { useSelector } from 'react-redux'
// import isAdmin from '../utils/isAdmin'

// const AdminPermision = ({children}) => {
//     const user = useSelector(state => state.user)


//   return (
//     <>
//         {
//             isAdmin(user.role) ?  children : <p className='text-red-600 bg-red-100 p-4'>Do not have permission</p>
//         }
//     </>
//   )
// }

// export default AdminPermision



//temporary check kr rha hu is code se 
// const AdminPermision = ({children}) => {
//     const user = useSelector(state => state.user)

//     console.log("USER DATA:", user)
//     console.log("USER ROLE:", user.role)

//     return (
//         <>
//             {
//                 isAdmin(user.role)
//                     ? children
//                     : <p className='text-red-600 bg-red-100 p-4'>
//                         Do not have permission
//                       </p>
//             }
//         </>
//     )
// }


// import React from 'react'
// import { useSelector } from 'react-redux'
// import isAdmin from '../utils/isAdmin'

// const AdminPermision = ({ children }) => {
//     const user = useSelector(state => state.user)

//     console.log("USER DATA:", user)
//     console.log("USER ROLE:", user?.role)

//     return (
//       <>
//         {
//           isAdmin(user?.role)
//             ? children
//               : <p className='text-red-600 bg-red-100 p-4'>
//                 Do not have permission
//               </p>
//         }
//       </>
//     )
// }

// export default AdminPermision



import React from 'react'
import { useSelector } from 'react-redux'
import isAdmin from '../utils/isAdmin'

const AdminPermision = ({ children }) => {

    const user = useSelector(state => state.user)

    // User details abhi load ho rahi hain
    if (!user?._id) {
        return null
    }

    return (
        <>
            {
                isAdmin(user?.role)
                    ? children
                    : <p className='text-red-600 bg-red-100 p-4'>
                        Do not have permission
                      </p>
            }
        </>
    )
}

export default AdminPermision