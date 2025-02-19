import React, { useState } from "react";
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';


const MategrialSelect = (props: any) => {
    const { options, optionKey = "orderId", selectedOption, handleChange, placeholder = "Select Order", searchKeys = ["orderId"] } = props;
    const [optionList, setOptionList] = useState(options)
    const [searchText, setSearchText] = useState("");

    const handleSearch = (e: any) => {
        // e.preventDefault();
        setSearchText(e.target.value)
        const updatedlist: any = options.filter((val: any) => (
            val?.[searchKeys[0]]?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
            val?.[searchKeys[1]]?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
            val?.[searchKeys[2]]?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
            val?.[searchKeys[3]]?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase())
        ));
        setOptionList(updatedlist)
    }

    return (
        <div className="flex items-center w-full relative material-them-select" >
            <FormControl sx={{ minWidth: "100%", margin: 0 }}>
                <Select
                    value={selectedOption}
                    onChange={handleChange}
                    label={"Select order"}
                    displayEmpty
                    inputProps={{ 'aria-label': 'Without label' }}
                >
                    <TextField
                        className="w-full mb-0 h-[40px]"
                        sx={{ margin: '0 0 10px 0', padding: '4.5px 14px' }}
                        placeholder={placeholder}
                        value={searchText}
                        onChange={(e) => handleSearch(e)}
                    />
                    <MenuItem value="" style={{display: "none"}}>{"Select Order"}</MenuItem>
                    {optionList.map((val: any) => {
                        return <MenuItem value={val?.[optionKey]}>{val?.[optionKey]}</MenuItem>
                    })}
                </Select>
            </FormControl>
        </div >
    )
}

export default MategrialSelect;