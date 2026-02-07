"use client"
import { useState } from "react"
import { Autocomplete, TextField, Chip, Checkbox, Box, FormControl, FormLabel, Paper, ListItemText } from "@mui/material"
import CloseIcon from "@mui/icons-material/Close"
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank"
import CheckBoxIcon from "@mui/icons-material/CheckBox"
const icon = <CheckBoxOutlineBlankIcon fontSize="small" />
const checkedIcon = <CheckBoxIcon fontSize="small" />

/**
 * Author: Omkar Waghchaure
 */

export default function MultiSelect({
    options = [],
    selected = [],
    onChange,
    placeholder = "Select items...",
    label,
    className,
}) {
    const [open, setOpen] = useState(false)

    const handleChange = (event, newValue) => {
        // Check if "Select all" was clicked
        const selectAllOption = newValue.find((item) => item.value === "select-all")

        if (selectAllOption) {
            // If "Select all" is in the new selection
            if (selected.length === options.length) {
                // If all were selected, deselect all
                onChange([])
            } else {
                // Otherwise, select all
                onChange(options.map((opt) => opt.value))
            }
        } else {
            // Normal selection
            onChange(newValue.map((item) => item.value))
        }
    }

    const handleDelete = (valueToDelete) => {
        onChange(selected.filter((value) => value !== valueToDelete))
    }

    const selectedOptions = options.filter((option) => selected.includes(option.value))
    const allSelected = selected.length === options.length && options.length > 0

    // Add "Select all" option to the list
    const optionsWithSelectAll = [{ label: "Select all", value: "select-all" }, ...options]

    return (
        <FormControl fullWidth className={className}>
            {label && <FormLabel sx={{ mb: 1, color: "text.primary", fontWeight: 300,fontSize:"12px" }}>{label}</FormLabel>}
            <Autocomplete
                multiple
                open={open}
                onOpen={() => setOpen(true)}
                onClose={() => setOpen(false)}
                options={optionsWithSelectAll}
                value={selectedOptions}
                onChange={handleChange}
                disableCloseOnSelect
                getOptionLabel={(option) => option.label}
                isOptionEqualToValue={(option, value) => option.value === value.value}
                renderOption={(props, option, { selected: isSelected }) => {
                    // const isSelectAll = option.value === "select-all"
                    // const checked = isSelectAll ? allSelected : isSelected;
                    const {key, ...rest} = props;
                    return (
                        <li key={key} {...rest}>
                            {/* <Checkbox icon={icon} checkedIcon={checkedIcon} style={{ marginRight: 8 }} checked={checked} /> */}
                            <ListItemText primary={option.label} />
                        </li>
                    )
                }}
                renderTags={() => null}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        placeholder={selectedOptions.length === 0 ? placeholder : ""}
                        InputProps={{
                            ...params.InputProps,
                            startAdornment: (
                                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mr: 1 }}>
                                    {selectedOptions.map((option) => (
                                        <Chip
                                            key={option.value}
                                            label={option.label}
                                            size="small"
                                            onDelete={() => handleDelete(option.value)}
                                            deleteIcon={
                                                <CloseIcon
                                                    onMouseDown={(e) => {
                                                        e.stopPropagation()
                                                    }}
                                                />
                                            }
                                            sx={{
                                                height: "24px",
                                                fontSize: "0.875rem",
                                                backgroundColor: "action.selected",
                                                "& .MuiChip-deleteIcon": {
                                                    fontSize: "16px",
                                                },
                                            }}
                                        />
                                    ))}
                                </Box>
                            ),
                        }}
                    />
                )}
                PaperComponent={(props) => <Paper {...props} sx={{ mt: 1 }} />}
            />
        </FormControl>
    )
}
