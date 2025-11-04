import {createStore} from "redux";
const initialState={
    task:[]
}

const addTask="Todo/add";
const deleteTask="Todo/delete";
const clearTask="Todo/clear";

//Task 1: Creating the reducer function
const taskReducer=(state=initialState,action)=>{
    switch(action.type){
        case addTask:
            return {...state,
                task:[...state.task,action.payload]
                
            }
            case deleteTask:
                const updatedTask=state.task.filter((currTask,index)=>{
                    return index!==action.payload;
                });
                return{...state,
                    task:updatedTask
                }
                case clearTask:
                    return {task:[]};

                default:
                    return state;
    }
}

//Task 2: Creating a redux store
export const myStore=createStore(taskReducer);
console.log(myStore);

//Task 4: An Action creater
export const addAction=(data)=>{
    return {type:addTask,payload:data}
};
export const deleteAction=(data)=>{
    return {type:deleteTask,payload:data}
}
export const clearAllAction=()=>{
    return {type:clearTask};
}


//Task 3: Creating a dispatch to send actions
//myStore.dispatch({type:addTask,payload:"Buy HTML course."});
myStore.dispatch(addAction("Buy HTML course."));

//myStore.dispatch({type:addTask,payload:"Buy CSS course."});
myStore.dispatch(addAction("Buy CSS course."));

//myStore.dispatch({type:addTask,payload:"Buy JAVA-SCRIPT course."});
myStore.dispatch(addAction("Buy JS course."));

//myStore.dispatch({type:deleteTask,payload:2});
myStore.dispatch(deleteAction(1));
console.log("Courses after updated",myStore.getState());
