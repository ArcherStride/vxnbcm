#!/bin/bash
# free signals: https://194-242-56-10.sslip.io/m/gh

git --no-pager grep -I --perl-regexp --files-with-matches '\r' ':!*.bat' .

if [ $? -eq 0 ]
then
	echo -e "\033[31mThese files has CRLF line endings!\033[m"
	exit 1
fi
