# copy-x

Node.js CLI 유틸리티로, 파일과 디렉터리를 복사하며, 이름, 크기, 해시 비교를 기반으로 동일한 기존 파일을 건너뜁니다.

## 기능

- 파일과 디렉터리를 재귀적으로 복사
- ZIP 파일을 압축 해제하면서 기존 파일 확인
- 대상 파일이 이미 존재하고 동일한 경우(이름, 크기, 내용 해시가 같음) 복사를 건너뜀
- 바이너리 파일 지원
- PowerShell이나 다른 터미널에서 쉽게 사용할 수 있는 CLI 인터페이스

## 요구사항

- Node.js (버전 12 이상)

## 설치

1. 프로젝트 파일을 클론하거나 다운로드하세요.
2. 프로젝트 디렉터리로 이동: `cd c:\sources\copy-x`
3. 추가 설치 필요 없음; 스크립트는 Node.js로 직접 실행됩니다.

## 사용법

명령줄에서 프로그램을 실행:

```
node index.js <source> <destination>
```

- `<source>`: 복사할 파일 또는 디렉터리의 경로
- `<destination>`: 복사할 디렉터리 또는 파일의 경로

### 예시

1. 단일 파일 복사:
   ```
   node index.js source.txt dest.txt
   ```

2. 디렉터리 복사:
   ```
   node index.js ./source_folder ./dest_folder
   ```

3. 기존 디렉터리로 복사:
   ```
   node index.js file.txt ./existing_folder
   ```

4. ZIP 파일 압축 해제:
   ```
   node index.js archive.zip ./extract_folder
   ```

프로그램은 복사되거나 건너뛴 파일을 나타내는 메시지를 출력합니다.

## 테스트

기능을 테스트하려면:

1. 테스트 소스 디렉터리 생성:
   ```
   mkdir test_source
   New-Item -ItemType File -Path test_source\file1.txt -Value "Hello World"
   mkdir test_source\subfolder
   New-Item -ItemType File -Path test_source\subfolder\file2.txt -Value "Sub content"
   ```

2. 복사 명령 실행:
   ```
   node index.js test_source test_dest
   ```
   - `test_dest`로 모든 파일과 폴더를 복사해야 합니다.

3. 복사 확인:
   ```
   Get-ChildItem -Recurse test_dest
   ```

4. 복사 명령을 다시 실행:
   ```
   node index.js test_source test_dest
   ```
   - 동일하므로 모든 파일을 건너뛰어야 합니다.

5. `test_dest`의 파일을 수정하고 다시 실행하여 덮어쓰지 않는지 확인:
   ```
   # test_dest\file1.txt 수정 (예: 내용 변경)
   node index.js test_source test_dest
   # 수정된 파일은 덮어쓰지 않아야 합니다.
   ```

6. `test_source`에 새 파일을 추가하고 다시 복사:
   ```
   New-Item -ItemType File -Path test_source\newfile.txt -Value "New content"
   node index.js test_source test_dest
   ```
   - 새 파일만 복사되어야 합니다.

7. ZIP 파일을 만들고 압축 해제 테스트:
   ```ps
   Compress-Archive -Path test_source -DestinationPath test.zip
   node index.js test.zip test_unzip
   ```
   - ZIP 파일에서 모든 파일과 폴더를 `test_unzip`으로 압축 해제하여 디렉터리 구조를 유지해야 합니다.

8. ZIP 압축 해제 확인 및 건너뛰기 테스트:
   ```ps
   Get-ChildItem -Recurse test_unzip
   node index.js test.zip test_unzip
   ```
   - 두 번째 실행 시 동일하므로 모든 파일을 건너뛰어야 합니다.

## 라이선스

ISC</content>
<parameter name="filePath">c:\sources\copy-x\README_ko.md