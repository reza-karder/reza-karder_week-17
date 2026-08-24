import styles from "./NotFound.module.css" 

function NotFound() {
 return (
   <div className={styles.not_found}>
    <i className="fa-regular fa-circle-user"></i>
    <h2 className={styles.title}>No Contact Selected To Show</h2>
   </div>
  )
}

export default NotFound