# copy-x

A Node.js CLI utility for copying files and directories, skipping existing files that are identical based on name, size, and hash comparison.

## Features

- Copies files and directories recursively
- Extracts ZIP files while checking for existing files
- Skips copying if the destination file already exists and is identical (same name, size, and content hash)
- Supports binary files
- CLI interface for easy use in PowerShell or other terminals

## Requirements

- Node.js (version 12 or higher)

## Installation

1. Clone or download the project files.
2. Navigate to the project directory: `cd c:\sources\copy-x`
3. No additional installation required; the script runs directly with Node.js.

## Usage

Run the program from the command line:

```
node index.js <source> <destination>
```

- `<source>`: Path to the file or directory to copy from
- `<destination>`: Path to the directory or file to copy to

### Examples

1. Copy a single file:
   ```
   node index.js source.txt dest.txt
   ```

2. Copy a directory:
   ```
   node index.js ./source_folder ./dest_folder
   ```

3. Copy to an existing directory:
   ```
   node index.js file.txt ./existing_folder
   ```

4. Extract a ZIP file:
   ```
   node index.js archive.zip ./extract_folder
   ```

The program will output messages indicating which files are copied or skipped.

## Testing

To test the functionality:

1. Create a test source directory:
   ```
   mkdir test_source
   New-Item -ItemType File -Path test_source\file1.txt -Value "Hello World"
   mkdir test_source\subfolder
   New-Item -ItemType File -Path test_source\subfolder\file2.txt -Value "Sub content"
   ```

2. Run the copy command:
   ```
   node index.js test_source test_dest
   ```
   - This should copy all files and folders to `test_dest`.

3. Verify the copy:
   ```
   Get-ChildItem -Recurse test_dest
   ```

4. Run the copy command again:
   ```
   node index.js test_source test_dest
   ```
   - This should skip all files since they are identical.

5. Modify a file in `test_dest` and run again to confirm it doesn't overwrite:
   ```
   # Modify test_dest\file1.txt (e.g., change content)
   node index.js test_source test_dest
   # The modified file should not be overwritten
   ```

6. Add a new file to `test_source` and copy again:
   ```
   New-Item -ItemType File -Path test_source\newfile.txt -Value "New content"
   node index.js test_source test_dest
   ```
   - Only the new file should be copied.

7. Create a ZIP file and test extraction:
   ```ps
   Compress-Archive -Path test_source -DestinationPath test.zip
   node index.js test.zip test_unzip
   ```
   - This should extract all files and folders from the ZIP to `test_unzip`, maintaining the directory structure.

8. Verify ZIP extraction and test skipping:
   ```ps
   Get-ChildItem -Recurse test_unzip
   node index.js test.zip test_unzip
   ```
   - The second run should skip all files since they are identical.

## License

ISC</content>
<parameter name="filePath">c:\sources\copy-x\README.md