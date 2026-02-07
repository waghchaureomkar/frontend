import { TextareaAutosize } from '@mui/material'
import React from 'react'

function Textarea(ele) {
    const {namekey,type,props,form} = ele;
    return (
        <TextareaAutosize
            label={
                props?.label ? (
                  <>
                    {" "}
                    {props?.label} {props?.required && <span style={{ color: "red" }}>*</span>}
                  </>
                ) :""
              }
            variant={"standard"}
            // fullWidth
            // {...form.register(namekey)}
            required={props?.required}
            disabled={props?.disabled}
            name={namekey}
            maxLength={65}
            // inputProps={{ 
            //     readOnly: true,
            // }}
        />
    )
}

export default Textarea