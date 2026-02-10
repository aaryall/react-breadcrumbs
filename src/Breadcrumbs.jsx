import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Breadcrumbs = () => {
    const {pathname} = useLocation();
    const pathnames = pathname.split("/").filter((x)=>x);
    console.log('location',pathnames)
    let breadcrumbPath = ""
  return (
    <div>
        <Link to="/">Home</Link>
        {
            pathnames.map((name,ind)=>{
                breadcrumbPath =breadcrumbPath + `/${name}`
                const isLast = ind ===pathnames.length-1;
                console.log('isLast ',isLast);

                return isLast? <span>/{name}</span>:(
                    <span>/
                        <Link key={breadcrumbPath} to={breadcrumbPath}>{name}
                        </Link>
                    </span>
                )
            })
        }
      
    </div>
  )
}

export default Breadcrumbs
